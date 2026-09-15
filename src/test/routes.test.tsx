import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App'

/**
 * 冒烟测试：在 jsdom 里真实挂载每一条路由。
 * 编译通过不等于能跑起来 —— 未定义的字段访问、Hook 用法错误、three.js 初始化失败
 * 这些问题只有真正渲染一次才会暴露。
 */

interface RouteCase {
  path: string
  /** 该页面上确定存在于单个元素内的文本 */
  marker: RegExp | string
  name: string
}

const ROUTES: RouteCase[] = [
  { path: '/', name: '首页 StyleHub', marker: '同一个人的十种诠释' },
  { path: '/deepspace', name: 'Deep Space', marker: '四个数字' },
  { path: '/terminal', name: 'Terminal', marker: /Tab 补全/ },
  { path: '/bento', name: 'Bento', marker: 'BENTO · 03' },
  { path: '/swiss', name: 'Swiss', marker: '需要改进的' },
  // 用 titleEn 而不是中文标题：中文标题同时出现在左侧粘性章节轴里，会匹配到两个元素
  { path: '/story', name: 'Story', marker: 'TO THOSE BEHIND ME' },
  // 亮色系的标记统一取顶栏那枚印章：全页只出现一次，不会被章节标题撞车
  { path: '/brutalism', name: 'Neo-Brutalism', marker: 'NEO-BRUTALISM · 06' },
  { path: '/memphis', name: 'Memphis', marker: 'MEMPHIS · 07' },
  { path: '/bauhaus', name: 'Bauhaus', marker: 'BAUHAUS · 08' },
  { path: '/pop', name: 'Pop Comic', marker: 'POP COMIC · 09' },
  { path: '/riso', name: 'Risograph', marker: 'RISOGRAPH · 10' },
]

describe('路由冒烟测试', () => {
  for (const route of ROUTES) {
    it(`${route.name} 能渲染出内容`, async () => {
      render(
        <MemoryRouter initialEntries={[route.path]}>
          <App />
        </MemoryRouter>,
      )

      // 页面是 React.lazy 加载的，用 findBy* 等它解析完成
      expect(await screen.findByText(route.marker)).toBeTruthy()
    })
  }

  it('未知路径回落到首页而不是白屏', async () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <App />
      </MemoryRouter>,
    )

    expect(await screen.findByText('同一个人的十种诠释')).toBeTruthy()
  })
})
