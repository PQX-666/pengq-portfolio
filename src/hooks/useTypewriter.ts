import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export interface TypewriterOptions {
  /** 每字符间隔（毫秒） */
  speed?: number
  /** 开始前延迟（毫秒） */
  delay?: number
  /** 传 false 可让这段文字直接出现（例如非首屏的命令输出） */
  enabled?: boolean
  onDone?: () => void
}

/** 逐字输出。系统开启「减少动效」时直接给出完整文本。 */
export function useTypewriter(text: string, options: TypewriterOptions = {}) {
  const { speed = 26, delay = 0, enabled = true } = options
  const reduced = usePrefersReducedMotion()
  const animate = enabled && !reduced

  const onDoneRef = useRef(options.onDone)
  onDoneRef.current = options.onDone

  const [count, setCount] = useState(animate ? 0 : text.length)

  useEffect(() => {
    if (!animate) {
      setCount(text.length)
      onDoneRef.current?.()
      return
    }

    setCount(0)
    if (text.length === 0) {
      onDoneRef.current?.()
      return
    }

    let i = 0
    let timer = 0

    const tick = () => {
      i += 1
      setCount(i)
      if (i >= text.length) {
        onDoneRef.current?.()
        return
      }
      timer = window.setTimeout(tick, speed)
    }

    timer = window.setTimeout(tick, delay)
    return () => window.clearTimeout(timer)
  }, [text, speed, delay, animate])

  return { text: text.slice(0, count), done: count >= text.length }
}
