import { describe, expect, it } from 'vitest'
import { chapters, chapterById, chapterGroups } from '../data/chapters'
import { metrics } from '../data/profile'
import { completeInput, runCommand } from '../styles/terminal/commands'

/**
 * 数据层的完整性约束。
 * 十二个章节同时被五种风格消费，任何一处 id 拼写错误都会导致某个页面静默少显示一块内容 ——
 * 这类问题在浏览器里很难被发现，用测试卡住最划算。
 */

describe('章节数据一致性', () => {
  it('每个大章引用的章节 id 都真实存在', () => {
    for (const group of chapterGroups) {
      for (const id of group.chapterIds) {
        expect(chapterById(id), `大章 ${group.id} 引用了不存在的章节 ${id}`).toBeDefined()
      }
    }
  })

  it('每个章节都被至少一个大章引用（否则瑞士排版页会漏掉它）', () => {
    const referenced = new Set(chapterGroups.flatMap((group) => group.chapterIds))
    for (const chapter of chapters) {
      expect(referenced.has(chapter.id), `章节 ${chapter.id} 没有被任何大章引用`).toBe(true)
    }
  })

  it('slug 唯一（终端的虚拟文件系统依赖这一点）', () => {
    const slugs = chapters.map((chapter) => chapter.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('每个章节都有正文，不是只有一个标题', () => {
    for (const chapter of chapters) {
      expect(chapter.body.length, `章节 ${chapter.id} 没有正文`).toBeGreaterThan(0)
      expect(chapter.lead.length, `章节 ${chapter.id} 没有摘要`).toBeGreaterThan(0)
    }
  })

  it('数据卡的标记与 id 对得上', () => {
    const ids = metrics.map((metric) => metric.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const metric of metrics) {
      expect(metric.value).toBeGreaterThan(0)
    }
  })
})

describe('终端命令', () => {
  it('cat 能展开全部十二个章节，且不报错', () => {
    for (const chapter of chapters) {
      const result = runCommand(`cat ${chapter.slug}`)
      expect(result.lines, `cat ${chapter.slug} 没有输出`).toBeDefined()
      expect(
        result.lines?.some((line) => line.kind === 'error'),
        `cat ${chapter.slug} 报错了`,
      ).toBe(false)
    }
  })

  it('省略 .md 后缀也能 cat', () => {
    const result = runCommand('cat 01-关于我')
    expect(result.lines?.some((line) => line.kind === 'error')).toBe(false)
  })

  it('未知命令给出错误提示而不是抛异常', () => {
    const result = runCommand('foobarbaz')
    expect(result.lines?.[0].kind).toBe('error')
  })

  it('clear 返回清屏指令', () => {
    expect(runCommand('clear').clear).toBe(true)
  })

  it('空输入不产生任何输出', () => {
    expect(runCommand('   ').lines).toBeUndefined()
  })

  it('Tab 能补全唯一的命令前缀', () => {
    expect(completeInput('who')).toBe('whoami ')
  })

  it('前缀有歧义时不擅自补全', () => {
    // cat 与 clear 都以 c 开头
    expect(completeInput('c')).toBeNull()
  })
})
