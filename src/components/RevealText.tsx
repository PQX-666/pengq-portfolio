import type { CSSProperties } from 'react'
import { useMemo } from 'react'
import { useInView } from '../hooks/useInView'

export interface RevealTextProps {
  text: string
  /**
   * sentence —— 按中文句末标点切分，每句一行，逐行从遮罩下方推入（瑞士排版用）
   * none     —— 整段作为一个遮罩块一起推入
   */
  split?: 'sentence' | 'none'
  /** 相邻行之间的延迟（毫秒） */
  stagger?: number
  /** 整体起始延迟（毫秒） */
  delay?: number
  className?: string
}

const SENTENCE_RE = /[^。！？]+[。！？]?/g

export function RevealText({
  text,
  split = 'sentence',
  stagger = 70,
  delay = 0,
  className,
}: RevealTextProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.2 })

  const lines = useMemo(() => {
    if (split === 'none') return [text]
    return text.match(SENTENCE_RE)?.map((s) => s.trim()).filter(Boolean) ?? [text]
  }, [text, split])

  return (
    <span ref={ref} className={`reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}>
      {lines.map((line, i) => (
        <span
          key={`${i}-${line.slice(0, 8)}`}
          className="reveal-line"
          style={{ '--reveal-delay': `${delay + i * stagger}ms` } as CSSProperties}
        >
          <span className="reveal-inner">{line}</span>
        </span>
      ))}
    </span>
  )
}
