import { useEffect, useRef, useState } from 'react'

export interface UseInViewOptions {
  /** 可见比例阈值 */
  threshold?: number
  /** 外扩/内缩判定区，负数表示提前量 */
  rootMargin?: string
  /** true 表示进入后不再复位（滚动叙事用 false 以获得来回高亮） */
  once?: boolean
}

/**
 * IntersectionObserver 的类型安全封装。
 * 环境不支持时直接判定为可见 —— 内容永远可达，动效只是增强。
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setInView(false)
          }
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return { ref, inView }
}
