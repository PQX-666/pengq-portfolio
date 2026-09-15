import { chapters, chapterBySlug } from '../../data/chapters'
import {
  awards,
  experiences,
  identity,
  interests,
  metrics,
  readings,
  skillGroups,
  values,
} from '../../data/profile'

export type LineKind = 'plain' | 'accent' | 'dim' | 'strong' | 'error'

export interface Line {
  kind: LineKind
  text: string
}

export interface CommandResult {
  lines?: Line[]
  clear?: boolean
}

export const text = (line: string, kind: LineKind = 'plain'): Line => ({ kind, text: line })
const blank = () => text('')

const RULE = '─'.repeat(56)

function heading(title: string): Line[] {
  return [text(RULE, 'dim'), text(title, 'accent'), text(RULE, 'dim')]
}

/* ── 命令定义 ─────────────────────────────────────────────── */

interface Command {
  name: string
  usage: string
  description: string
  run: (args: string[]) => CommandResult
}

const identityCommand: Command = {
  name: 'whoami',
  usage: 'whoami',
  description: '一行说清我是谁',
  run: () => ({
    lines: [
      text(`${identity.name}  (${identity.nameEn})`, 'strong'),
      text(`${identity.major} · ${identity.school} · ${identity.period}`),
      text(`${identity.hometown}`),
      blank(),
      text(identity.position, 'accent'),
    ],
  }),
}

const aboutCommand: Command = {
  name: 'about',
  usage: 'about',
  description: '定位、人生态度与长期目标',
  run: () => ({
    lines: [
      ...heading('ABOUT'),
      text('长期方向', 'dim'),
      text(`  ${identity.directions.join('  /  ')}`),
      blank(),
      text('人生态度', 'dim'),
      text(`  ${identity.motto}`),
      blank(),
      text('长期目标', 'dim'),
      text(`  ${identity.goal}`),
    ],
  }),
}

const eduCommand: Command = {
  name: 'edu',
  usage: 'edu',
  description: '教育与学业数据',
  run: () => ({
    lines: [
      ...heading('EDUCATION'),
      text(`${identity.school}    ${identity.major}    ${identity.degree}`),
      text(`${identity.period}`, 'dim'),
      blank(),
      ...metrics.map((m) =>
        text(
          `  ${m.labelEn.padEnd(10)} ${m.prefix ?? ''}${m.value}${m.suffix ?? ''}  ${m.label}`,
        ),
      ),
      blank(),
      text('奖项', 'dim'),
      ...awards.map((a) => text(`  · ${a.title}  [${a.level}]`)),
    ],
  }),
}

const projectsCommand: Command = {
  name: 'projects',
  usage: 'projects',
  description: '经历与项目（部分内容用 cat 展开）',
  run: () => ({
    lines: [
      ...heading('EXPERIENCES'),
      ...experiences.flatMap((e) => [
        text(`${e.role}`, 'strong'),
        text(`  ${e.org} · ${e.period} · ${e.category}`, 'dim'),
        text(`  ${e.summary}`),
        text(`  关键词: ${e.keywords.join(' / ')}`, 'dim'),
        blank(),
      ]),
    ],
  }),
}

const skillsCommand: Command = {
  name: 'skills',
  usage: 'skills',
  description: '能力结构',
  run: () => ({
    lines: [
      ...heading('SKILLS'),
      ...skillGroups.flatMap((g) => [
        text(`${g.title}  /  ${g.titleEn}`, 'accent'),
        ...g.items.map((item) => text(`  · ${item}`)),
        blank(),
      ]),
    ],
  }),
}

const valuesCommand: Command = {
  name: 'values',
  usage: 'values',
  description: '价值观',
  run: () => ({
    lines: [
      ...heading('VALUES'),
      ...values.flatMap((v) => [
        text(`${v.title}  /  ${v.titleEn}`, 'accent'),
        text(`  ${v.body}`),
        blank(),
      ]),
    ],
  }),
}

const lifeCommand: Command = {
  name: 'life',
  usage: 'life',
  description: '运动与阅读',
  run: () => ({
    lines: [
      ...heading('OFF THE CLOCK'),
      text('运动', 'dim'),
      ...interests.map((i) => text(`  · ${i.label}  —  ${i.detail}`)),
      blank(),
      text('阅读方向', 'dim'),
      text(`  ${readings.join(' / ')}`),
    ],
  }),
}

const lsCommand: Command = {
  name: 'ls',
  usage: 'ls [chapters]',
  description: '列出虚拟文件系统内容',
  run: (args) => {
    const target = args[0]
    if (target && target !== 'chapters' && target !== '~/chapters') {
      return { lines: [text(`ls: 无法访问 '${target}': 没有那个文件或目录`, 'error')] }
    }
    return {
      lines: [
        text('~/chapters/', 'dim'),
        ...chapters.map((c) => text(`  ${c.slug.padEnd(24)} ${c.lead.slice(0, 22)}…`, 'plain')),
        blank(),
        text(`共 ${chapters.length} 个文件。用 cat <文件名> 展开全文。`, 'dim'),
      ],
    }
  },
}

const catCommand: Command = {
  name: 'cat',
  usage: 'cat <文件名>',
  description: '展开某个章节的全文',
  run: (args) => {
    const name = args[0]
    if (!name) {
      return {
        lines: [
          text('cat: 缺少操作数', 'error'),
          text('用法: cat <文件名>   先跑一次 ls 看看有哪些文件。', 'dim'),
        ],
      }
    }

    const chapter = chapterBySlug(name) ?? chapterBySlug(`${name}.md`)
    if (!chapter) {
      const guess = chapters.find((c) => c.slug.includes(name.replace(/\.md$/, '')))
      return {
        lines: [
          text(`cat: ${name}: 没有那个文件或目录`, 'error'),
          ...(guess ? [text(`你是不是要找 ${guess.slug} ?`, 'dim')] : []),
        ],
      }
    }

    return {
      lines: [
        text(`# ${chapter.index} ${chapter.title}`, 'accent'),
        text(`# ${chapter.titleEn}  ·  ${chapter.period}`, 'dim'),
        text(`# tags: ${chapter.tags.join(', ')}`, 'dim'),
        blank(),
        text(chapter.lead, 'strong'),
        blank(),
        ...chapter.body.flatMap((p) => [text(p), blank()]),
      ],
    }
  },
}

const helpCommand: Command = {
  name: 'help',
  usage: 'help',
  description: '显示所有可用命令',
  run: () => ({
    lines: [
      ...heading('AVAILABLE COMMANDS'),
      ...[...COMMAND_ORDER].map((c) =>
        text(`  ${c.name.padEnd(11)} ${c.description}`),
      ),
      blank(),
      text('  clear       清屏（或按 Ctrl+L）', 'dim'),
      blank(),
      text('提示: Tab 补全，↑/↓ 翻历史，直接点左边的文件名也能展开。', 'accent'),
    ],
  }),
}

const contactCommand: Command = {
  name: 'contact',
  usage: 'contact',
  description: '如何找到我',
  run: () => ({
    lines: [
      ...heading('CONTACT'),
      text(`  学校   ${identity.school}`),
      text(`  专业   ${identity.major}  ${identity.degree}`),
      text(`  家乡   ${identity.hometown}`),
      blank(),
      text('  站内其它四种呈现方式：', 'dim'),
      text('  /deepspace  /bento  /swiss  /story', 'accent'),
    ],
  }),
}

const clearCommand: Command = {
  name: 'clear',
  usage: 'clear',
  description: '清屏',
  run: () => ({ clear: true }),
}

const sudoCommand: Command = {
  name: 'sudo',
  usage: 'sudo <anything>',
  description: '试试看',
  run: () => ({
    lines: [
      text('权限不足。', 'error'),
      text('成长这件事没有快捷键，也不支持提权。', 'dim'),
    ],
  }),
}

const COMMAND_ORDER: Command[] = [
  helpCommand,
  identityCommand,
  aboutCommand,
  eduCommand,
  projectsCommand,
  skillsCommand,
  valuesCommand,
  lifeCommand,
  lsCommand,
  catCommand,
  contactCommand,
  clearCommand,
  sudoCommand,
]

const commandMap = new Map(COMMAND_ORDER.map((c) => [c.name, c]))

/* ── 对外接口 ─────────────────────────────────────────────── */

function tokenize(input: string): string[] {
  return input.trim().split(/\s+/).filter(Boolean)
}

export function runCommand(input: string): CommandResult {
  const tokens = tokenize(input)
  if (tokens.length === 0) return {}

  const [name, ...args] = tokens
  const command = commandMap.get(name)

  if (!command) {
    const near = COMMAND_ORDER.map((c) => c.name).filter((n) => n.startsWith(name[0]))
    return {
      lines: [
        text(`${name}: command not found`, 'error'),
        ...(near.length ? [text(`你是不是想输入: ${near.join(' / ')}`, 'dim')] : []),
        text('输入 help 查看全部命令。', 'dim'),
      ],
    }
  }

  return command.run(args)
}

/** Tab 补全候选：命令名 + 章节文件名 */
export const completions: string[] = [
  ...COMMAND_ORDER.map((c) => c.name),
  ...chapters.map((c) => c.slug),
]

export function completeInput(input: string): string | null {
  const trimmed = input.trimStart()
  if (!trimmed) return null

  const isFirstToken = !trimmed.includes(' ')
  const pool = isFirstToken ? COMMAND_ORDER.map((c) => c.name) : chapters.map((c) => c.slug)
  const prefix = isFirstToken ? trimmed : trimmed.slice(trimmed.lastIndexOf(' ') + 1)

  const matches = pool.filter((item) => item.startsWith(prefix) && item !== prefix)
  if (matches.length !== 1) return null

  return isFirstToken
    ? `${matches[0]} `
    : `${trimmed.slice(0, trimmed.lastIndexOf(' ') + 1)}${matches[0]} `
}

export const BOOT_LINES: Line[] = [
  text('pengq-portfolio  ·  shell v1.0', 'dim'),
  text('正在挂载 ~/chapters …  完成', 'dim'),
  text('输入 help 查看全部命令。', 'accent'),
  blank(),
]
