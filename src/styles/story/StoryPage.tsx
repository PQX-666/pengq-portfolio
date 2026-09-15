import { BackToHub } from '../../components/BackToHub'
import { RevealText } from '../../components/RevealText'
import { TopProgress } from '../../components/TopProgress'
import { chapters } from '../../data/chapters'
import { identity, metrics } from '../../data/profile'
import { useActiveChapter } from '../../hooks/useActiveChapter'
import { ChapterFigure } from './ChapterFigure'
import { StickyAxis } from './StickyAxis'
import './story.css'

export default function StoryPage() {
  const activeId = useActiveChapter(chapters, chapters[0].id)
  const activeIndex = chapters.findIndex((c) => c.id === activeId)

  return (
    <div className="story-root">
      <TopProgress />

      <div className="story-shell story-bar">
        <BackToHub className="story-back" />
        <span>
          {String(activeIndex + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
        </span>
      </div>

      <main id="main" className="story-shell">
        <header className="story-hero">
          <h1 className="story-hero-name">{identity.name}</h1>
          <p className="story-hero-motto">{identity.motto}</p>
          <div className="story-hero-meta">
            <span>
              {identity.school} · {identity.major}
            </span>
            <span>{identity.period}</span>
            <span>
              {metrics[0].value} GPA · 年级前 {metrics[1].value}%
            </span>
          </div>
        </header>

        <div className="story-layout">
          <StickyAxis chapters={chapters} activeId={activeId} />

          <div className="story-chapters">
            {chapters.map((chapter) => (
              <section
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                data-chapter={chapter.id}
                className="story-chapter"
                aria-labelledby={`title-${chapter.id}`}
              >
                <ChapterFigure kind={chapter.figure} />

                <div className="story-chapter-head">
                  <span className="story-chapter-index">{chapter.index}</span>
                  <span>{chapter.period}</span>
                </div>

                <h2 id={`title-${chapter.id}`} className="story-chapter-title">
                  {chapter.title}
                </h2>
                <p className="story-chapter-en">{chapter.titleEn}</p>

                <p className="story-lead">{chapter.lead}</p>

                <div className="story-body">
                  {chapter.body.map((paragraph, i) => (
                    <RevealText key={i} text={paragraph} split="none" />
                  ))}
                </div>

                <ul className="story-chapter-tags">
                  {chapter.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <section className="story-outro">
          <h2 className="story-outro-goal">{identity.goal}</h2>
          <p className="story-outro-note">
            十二个章节到这里结束 —— 但故事没有。以上内容与另外四种风格出自同一份数据源。
          </p>
        </section>
      </main>
    </div>
  )
}
