import { useEffect, useState } from 'react'

/**
 * 追踪当前位于视口中线附近的章节。
 *
 * rootMargin 上下各收缩 45%，只有穿过中线的那一章算「当前」——
 * 比用 threshold 判断可见比例更稳定，不会在两章交界处来回跳。
 *
 * 与 useInView 保持一致：环境不支持 IntersectionObserver 时安静退化为
 * 高亮第一章，而不是抛错。`items` 必须是引用稳定的数组（如模块级常量）。
 */
export function useActiveChapter<T extends { id: string }>(items: T[], fallback: string) {
  const [activeId, setActiveId] = useState(fallback)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const sections: HTMLElement[] = []
    for (const item of items) {
      const element = document.querySelector<HTMLElement>(`[data-chapter="${item.id}"]`)
      if (element) sections.push(element)
    }
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const id = entry.target.getAttribute('data-chapter')
          if (id) setActiveId(id)
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  return activeId
}
