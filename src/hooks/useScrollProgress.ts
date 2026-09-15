import { useEffect } from 'react'

/**
 * 模块级共享的滚动进度（0 → 1）。
 *
 * 两个刻意的设计：
 *  1. 不走 useState —— 滚动是每帧事件，用 React 状态会让整棵树每秒重渲染 60 次。
 *     进度被写进 documentElement 的 CSS 变量 `--scroll-p`，由 CSS 直接消费
 *     （进度条 `scaleX(var(--scroll-p))`、章节轴 `scaleY(var(--scroll-p))`）。
 *  2. 用模块级对象而非 useRef —— three.js 场景需要在它自己的 rAF 循环里读取数值，
 *     共享同一个对象可以保证全站只有一个 scroll 监听器。
 */
export const scrollProgress = { current: 0 }

export function useScrollProgress() {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0

    const write = () => {
      frame = 0
      const max = root.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      scrollProgress.current = progress
      root.style.setProperty('--scroll-p', progress.toFixed(5))
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(write)
    }

    write()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      root.style.removeProperty('--scroll-p')
    }
  }, [])

  return scrollProgress
}
