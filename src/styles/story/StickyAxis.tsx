import type { Chapter } from '../../data/chapters'

export interface StickyAxisProps {
  chapters: Chapter[]
  activeId: string
}

/**
 * 左侧粘性章节轴。
 * 竖线的填充直接用 CSS 变量 --scroll-p（由 useScrollProgress 写入页面根元素），
 * 因此滚动时轴不需要任何 React 重渲染；只有"当前章节"切换才会 setState。
 */
export function StickyAxis({ chapters, activeId }: StickyAxisProps) {
  return (
    <nav className="story-axis" aria-label="章节导航">
      <div className="story-axis-rail" aria-hidden="true">
        <span className="story-axis-fill" />
      </div>

      <ol className="story-axis-list">
        {chapters.map((chapter) => {
          const active = chapter.id === activeId
          return (
            <li key={chapter.id} className={active ? 'is-active' : undefined}>
              <a href={`#chapter-${chapter.id}`} aria-current={active ? 'true' : undefined}>
                <span className="story-axis-dot" aria-hidden="true" />
                <span className="story-axis-index">{chapter.index}</span>
                <span className="story-axis-title">{chapter.title}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
