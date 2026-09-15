import type { CSSProperties, MouseEvent as ReactMouseEvent, ReactNode } from 'react'
import { useRef } from 'react'

export interface BentoCardProps {
  /** 对应 grid-template-areas 中的区域名 */
  area: string
  children: ReactNode
  className?: string
  tilt?: boolean
}

/**
 * 玻璃卡片。鼠标位置同时驱动两件事：
 *   --rx/--ry —— 卡片自身的 3D 倾斜
 *   --mx/--my —— 卡片内部跟随光标的高光位置
 * 全部写进 CSS 变量，不触发 React 重渲染。
 */
export function BentoCard({ area, children, className, tilt = true }: BentoCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || !tilt) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5

    el.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`)
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      className={`bento-card${className ? ` ${className}` : ''}`}
      style={{ gridArea: area } as CSSProperties}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="bento-card-inner">{children}</div>
    </div>
  )
}

export function BentoLabel({ children }: { children: ReactNode }) {
  return <span className="bento-label">{children}</span>
}
