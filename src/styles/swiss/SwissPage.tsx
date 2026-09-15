import { useEffect, useState } from 'react'
import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { RevealText } from '../../components/RevealText'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapterById, chapterGroups } from '../../data/chapters'
import { identity, metrics, weaknesses } from '../../data/profile'
import { GridOverlay } from './GridOverlay'
import './swiss.css'

const FACT_IDS = ['gpa', 'rank', 'team', 'stage']
const facts = FACT_IDS.map((id) => metrics.find((m) => m.id === id)!)

export default function SwissPage() {
  const [showGrid, setShowGrid] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable) return
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return
      if (event.key === 'g' || event.key === 'G') {
        event.preventDefault()
        setShowGrid((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="swiss-root">
      <GridOverlay visible={showGrid} />
      <TopProgress />

      <div className="swiss-bar swiss-container">
        <BackToHub className="swiss-back" />
        <span className="swiss-bar-hint">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-pressed={showGrid}
            style={{ all: 'unset', cursor: 'pointer' }}
          >
            按 <kbd>G</kbd> {showGrid ? '隐藏' : '显示'}网格
          </button>
        </span>
      </div>

      <main id="main">
        <header className="swiss-hero swiss-container">
          <div className="swiss-kicker">
            <span>{identity.nameEn}</span>
            <span>{identity.major}</span>
            <span>{identity.school}</span>
            <span>{identity.period}</span>
          </div>

          <h1 className="swiss-hero-name">{identity.name}</h1>

          <div className="swiss-hero-quote">
            <p>{identity.motto}</p>

            <dl className="swiss-hero-facts">
              {facts.map((fact) => (
                <div className="swiss-fact" key={fact.id}>
                  <dt className="swiss-fact-label">{fact.labelEn}</dt>
                  <dd style={{ margin: 0 }}>
                    <span className="swiss-fact-value">
                      <Counter
                        value={fact.value}
                        decimals={fact.decimals}
                        prefix={fact.prefix}
                        suffix={fact.suffix}
                      />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {chapterGroups.map((group, groupIndex) => (
          <section className="swiss-group swiss-container" key={group.id}>
            <div className="swiss-group-head">
              <span className="swiss-group-index">
                {String(groupIndex + 1).padStart(2, '0')}
              </span>
              <h2 className="swiss-group-title">{group.title}</h2>
              <span className="swiss-group-en">{group.titleEn}</span>
            </div>

            {group.chapterIds.map((chapterId) => {
              const chapter = chapterById(chapterId)
              if (!chapter) return null
              return (
                <article className="swiss-chapter" key={chapter.id}>
                  <div className="swiss-chapter-meta">
                    <span className="swiss-chapter-index">{chapter.index}</span>
                    <h3 className="swiss-chapter-title">{chapter.title}</h3>
                    <p className="swiss-chapter-en">{chapter.titleEn}</p>
                    <p className="swiss-chapter-period">{chapter.period}</p>
                    <ul className="swiss-chapter-tags">
                      {chapter.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="swiss-chapter-body">
                    <p className="swiss-lead">{chapter.lead}</p>
                    {chapter.body.map((paragraph, i) => (
                      <RevealText
                        key={`${chapter.id}-${i}`}
                        text={paragraph}
                        split="none"
                        className="swiss-para"
                      />
                    ))}
                  </div>
                </article>
              )
            })}
          </section>
        ))}

        {/* 缺点一节刻意留在最后：这份材料不想写成「优秀事迹」 */}
        <section className="swiss-group swiss-container">
          <div className="swiss-group-head">
            <span className="swiss-group-index">06</span>
            <h2 className="swiss-group-title">需要改进的</h2>
            <span className="swiss-group-en">STILL WORKING ON</span>
          </div>

          <div className="swiss-chapter">
            <div className="swiss-chapter-meta">
              <span className="swiss-chapter-index">—</span>
              <h3 className="swiss-chapter-title">聚焦</h3>
              <p className="swiss-chapter-en">FOCUS</p>
            </div>
            <div className="swiss-chapter-body">
              <p className="swiss-lead">
                我并不想把这份介绍写成一篇「优秀大学生事迹材料」。
              </p>
              {weaknesses.map((item) => (
                <RevealText key={item} text={item} split="none" className="swiss-para" />
              ))}
            </div>
          </div>
        </section>

        <footer className="swiss-footer swiss-container">
          <p>{identity.goal}</p>
          <SectionExpand label="五号字以下的内容">
            <p>
              这份页面消费的是与其它四种风格完全相同的数据源（
              <code>src/data/chapters.ts</code>）。排版范式的差异只发生在表现层 ——
              换一种字号、换一套网格、换一个阅读节奏，同一段人生读起来会完全不同。
            </p>
          </SectionExpand>
        </footer>
      </main>
    </div>
  )
}
