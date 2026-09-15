import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { RevealText } from '../../components/RevealText'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapterById, chapterGroups } from '../../data/chapters'
import { awards, experiences, identity, metrics, skillGroups } from '../../data/profile'
import './bauhaus.css'

/** 四张数据卡各用一种基本形，正好把圆 / 半圆 / 方 / 三角演示一遍 */
const SHAPES = ['circle', 'semicircle', 'square', 'triangle'] as const
const TONES = ['red', 'yellow', 'blue'] as const

export default function BauhausPage() {
  return (
    <div className="bauhaus-root">
      <TopProgress />

      <header className="bauhaus-topbar">
        <BackToHub className="bauhaus-back" />
        <span className="bauhaus-stamp">BAUHAUS · 08</span>
      </header>

      <main id="main" className="bauhaus-shell">
        <section className="bauhaus-hero">
          <div className="bauhaus-hero-text">
            <p className="bauhaus-kicker">
              {identity.nameEn} / {identity.majorEn}
            </p>

            <h1 className="bauhaus-name">{identity.name}</h1>

            <RevealText className="bauhaus-position" text={identity.position} />

            <p className="bauhaus-motto">{identity.motto}</p>
          </div>

          {/* 几何构成：圆、半圆、三角、横条 —— 全是 CSS 画的基本形 */}
          <div className="bauhaus-composition" aria-hidden="true">
            <span className="bh-circle" />
            <span className="bh-semicircle" />
            <span className="bh-triangle" />
            <span className="bh-bar" />
            <span className="bh-square" />
          </div>
        </section>

        <section className="bauhaus-metrics" aria-label="关键数据">
          {metrics.map((metric, i) => (
            <article key={metric.id} className="bauhaus-metric">
              <span
                className={`bauhaus-shape bh-shape-${SHAPES[i % SHAPES.length]} bh-tone-${TONES[i % TONES.length]}`}
                aria-hidden="true"
              />
              <span className="bauhaus-metric-value">
                <Counter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </span>
              <span className="bauhaus-metric-label">{metric.label}</span>
              <span className="bauhaus-metric-en">{metric.labelEn}</span>
            </article>
          ))}
        </section>

        <section className="bauhaus-block" aria-labelledby="bh-exp">
          <h2 id="bh-exp" className="bauhaus-h2">
            <span className="bauhaus-h2-en">EXPERIENCE</span>
            经历
          </h2>

          <ol className="bauhaus-rows">
            {experiences.map((item, i) => (
              <li key={item.id} className={`bauhaus-row bh-tone-${TONES[i % TONES.length]}`}>
                <span className="bauhaus-row-index">{String(i + 1).padStart(2, '0')}</span>

                <div className="bauhaus-row-main">
                  <div className="bauhaus-row-head">
                    <span className="bauhaus-row-cat">{item.category}</span>
                    <span className="bauhaus-row-period">{item.period}</span>
                  </div>

                  <h3 className="bauhaus-row-role">{item.role}</h3>
                  <p className="bauhaus-row-org">{item.org}</p>
                  <p className="bauhaus-row-summary">{item.summary}</p>

                  <ul className="bauhaus-tags">
                    {item.keywords.map((keyword) => (
                      <li key={keyword}>{keyword}</li>
                    ))}
                  </ul>

                  <SectionExpand label="展开职责">
                    <ul className="bauhaus-duties">
                      {item.duties.map((duty) => (
                        <li key={duty}>{duty}</li>
                      ))}
                    </ul>
                  </SectionExpand>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 章节按五个分组编排，每组一色 —— 像一组色彩构成的作业 */}
        {chapterGroups.map((group, groupIndex) => (
          <section
            key={group.id}
            className={`bauhaus-block bauhaus-group bh-tone-${TONES[groupIndex % TONES.length]}`}
            aria-labelledby={`bh-${group.id}`}
          >
            <h2 id={`bh-${group.id}`} className="bauhaus-h2">
              <span className="bauhaus-h2-en">{group.titleEn}</span>
              {group.title}
            </h2>

            <ol className="bauhaus-chapters">
              {group.chapterIds.map((chapterId) => {
                const chapter = chapterById(chapterId)
                if (!chapter) return null

                return (
                  <li key={chapter.id} className="bauhaus-chapter">
                    <div className="bauhaus-chapter-head">
                      <span className="bauhaus-chapter-index">{chapter.index}</span>
                      <div className="bauhaus-chapter-titles">
                        <h3 className="bauhaus-chapter-title">{chapter.title}</h3>
                        <span className="bauhaus-chapter-en">{chapter.titleEn}</span>
                      </div>
                      <span className="bauhaus-chapter-period">{chapter.period}</span>
                    </div>

                    <p className="bauhaus-chapter-lead">{chapter.lead}</p>

                    <SectionExpand label="读全文">
                      {chapter.body.map((paragraph, i) => (
                        <p key={i} className="bauhaus-para">
                          {paragraph}
                        </p>
                      ))}
                    </SectionExpand>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}

        <section className="bauhaus-block" aria-labelledby="bh-more">
          <h2 id="bh-more" className="bauhaus-h2">
            <span className="bauhaus-h2-en">ALSO</span>
            其他
          </h2>

          <div className="bauhaus-split">
            <div className="bauhaus-panel bh-tone-red">
              <h3 className="bauhaus-panel-title">荣誉</h3>
              <ul className="bauhaus-plain">
                {awards.map((award) => (
                  <li key={award.id}>
                    <span className="bauhaus-plain-level">{award.level}</span>
                    {award.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bauhaus-panel bh-tone-blue">
              <h3 className="bauhaus-panel-title">能力</h3>
              {skillGroups.map((group) => (
                <div key={group.id} className="bauhaus-skill">
                  <span className="bauhaus-skill-title">{group.title}</span>
                  <ul className="bauhaus-tags">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="bauhaus-footer">
          <p>
            {identity.school} · {identity.major} · {identity.period}
          </p>
          <p className="bauhaus-footer-en">{identity.schoolEn}</p>
        </footer>
      </main>
    </div>
  )
}
