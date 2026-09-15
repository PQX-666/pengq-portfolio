import type { CSSProperties } from 'react'
import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { RevealText } from '../../components/RevealText'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapterById, chapterGroups } from '../../data/chapters'
import { awards, experiences, identity, metrics, skillGroups } from '../../data/profile'
import './memphis.css'

/** 三色轮转 + 四种歪角 —— 没有两张卡是同一个角度。
    紫色不进轮转，因为它是唯一一个压黑字压白字都不够 4.5:1 的色。 */
const TONES = ['cyan', 'pink', 'yellow'] as const
const TILTS = ['-1.7deg', '1.3deg', '-0.9deg', '1.9deg'] as const

const tilt = (i: number) => ({ '--tilt': TILTS[i % TILTS.length] }) as CSSProperties

/** 整页铺底：SVG <pattern> 平铺的圆点，不是位图也不是 CSS 渐变 */
function Backdrop() {
  return (
    <svg className="memphis-backdrop" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="mm-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#1a1a1a" />
        </pattern>
      </defs>
      <rect className="memphis-backdrop-dots" width="100%" height="100%" fill="url(#mm-dots)" />
    </svg>
  )
}

/** 手绘波浪线：一条不断反射控制点的路径，用作区块之间的呼吸 */
function Squiggle() {
  return (
    <svg
      className="memphis-squiggle"
      viewBox="0 0 240 22"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 11 Q 16 1 30 11 T 58 11 T 86 11 T 114 11 T 142 11 T 170 11 T 198 11 T 226 11 T 240 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function Collage() {
  return (
    <div className="memphis-collage" aria-hidden="true">
      <span className="mm-shape mm-bullseye" />

      <span className="mm-shape mm-tile">
        <svg viewBox="0 0 120 120" focusable="false">
          <defs>
            <pattern
              id="mm-stripes"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="16" fill="#1a1a1a" />
            </pattern>
          </defs>
          <rect width="120" height="120" fill="url(#mm-stripes)" />
        </svg>
      </span>

      <span className="mm-shape mm-tri">
        <svg viewBox="0 0 100 92" focusable="false">
          <polygon
            points="50,7 93,85 7,85"
            fill="#ffd400"
            stroke="#1a1a1a"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="mm-shape mm-zig">
        <svg viewBox="0 0 260 40" preserveAspectRatio="none" focusable="false">
          <defs>
            <pattern id="mm-zigzag" width="26" height="14" patternUnits="userSpaceOnUse">
              <path
                d="M0 12 L6.5 3 L13 12 L19.5 3 L26 12"
                fill="none"
                stroke="#1a1a1a"
                strokeWidth="3"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </pattern>
          </defs>
          <rect width="260" height="40" fill="url(#mm-zigzag)" />
        </svg>
      </span>
    </div>
  )
}

export default function MemphisPage() {
  return (
    <div className="memphis-root">
      <Backdrop />
      <TopProgress />

      <header className="memphis-topbar">
        <BackToHub className="memphis-back" />
        <span className="memphis-stamp">MEMPHIS · 07</span>
      </header>

      <main id="main" className="memphis-shell">
        <section className="memphis-hero">
          <div>
            <p className="memphis-kicker">
              {identity.nameEn} / {identity.majorEn}
            </p>

            <h1 className="memphis-name">{identity.name}</h1>

            <RevealText className="memphis-position" text={identity.position} split="none" />

            <p className="memphis-motto">{identity.motto}</p>
          </div>

          <Collage />
        </section>

        <section className="memphis-metrics" aria-label="关键数据">
          {metrics.map((metric, i) => (
            <article key={metric.id} className="memphis-metric" style={tilt(i)}>
              <span className="memphis-metric-value">
                <Counter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </span>
              <span className="memphis-metric-label">{metric.label}</span>
              <span className="memphis-metric-en">{metric.labelEn}</span>
            </article>
          ))}
        </section>

        <Squiggle />

        <section className="memphis-block" aria-labelledby="mm-exp">
          <h2 id="mm-exp" className="memphis-h2">
            经历
            <span className="memphis-h2-en">EXPERIENCE</span>
          </h2>

          <ul className="memphis-cards">
            {experiences.map((item, i) => (
              <li
                key={item.id}
                className={`memphis-card mm-tone-${TONES[i % TONES.length]}`}
                style={tilt(i)}
              >
                <div className="memphis-card-head">
                  <span className="memphis-card-cat">{item.category}</span>
                  <span className="memphis-card-period">{item.period}</span>
                </div>

                <h3 className="memphis-card-role">{item.role}</h3>
                <p className="memphis-card-org">{item.org}</p>
                <p className="memphis-card-summary">{item.summary}</p>

                <ul className="memphis-tags">
                  {item.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>

                <SectionExpand label="展开职责">
                  <ul className="memphis-duties">
                    {item.duties.map((duty) => (
                      <li key={duty}>{duty}</li>
                    ))}
                  </ul>
                </SectionExpand>
              </li>
            ))}
          </ul>
        </section>

        <Squiggle />

        {chapterGroups.map((group, groupIndex) => (
          <section
            key={group.id}
            className="memphis-block"
            aria-labelledby={`mm-${group.id}`}
          >
            <h2 id={`mm-${group.id}`} className="memphis-h2">
              {group.title}
              <span className="memphis-h2-en">{group.titleEn}</span>
            </h2>

            <ul className="memphis-chapters">
              {group.chapterIds.map((chapterId, i) => {
                const chapter = chapterById(chapterId)
                if (!chapter) return null

                return (
                  <li
                    key={chapter.id}
                    className={`memphis-chapter mm-tone-${TONES[(groupIndex + i) % TONES.length]}`}
                    style={tilt(groupIndex + i)}
                  >
                    <div className="memphis-chapter-head">
                      <span className="memphis-chapter-index">{chapter.index}</span>
                      <div>
                        <h3 className="memphis-chapter-title">{chapter.title}</h3>
                        <span className="memphis-chapter-en">{chapter.titleEn}</span>
                      </div>
                      <span className="memphis-chapter-period">{chapter.period}</span>
                    </div>

                    <p className="memphis-chapter-lead">{chapter.lead}</p>

                    <SectionExpand label="读全文">
                      {chapter.body.map((paragraph, pi) => (
                        <p key={pi} className="memphis-para">
                          {paragraph}
                        </p>
                      ))}
                    </SectionExpand>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}

        <section className="memphis-block" aria-labelledby="mm-more">
          <h2 id="mm-more" className="memphis-h2">
            其他
            <span className="memphis-h2-en">ALSO</span>
          </h2>

          <div className="memphis-split">
            <div className="memphis-panel memphis-panel-yellow" style={tilt(0)}>
              <h3 className="memphis-panel-title">荣誉</h3>
              <ul className="memphis-list">
                {awards.map((award) => (
                  <li key={award.id}>
                    <span className="memphis-list-level">{award.level}</span>
                    {award.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="memphis-panel memphis-panel-cyan" style={tilt(3)}>
              <h3 className="memphis-panel-title">能力</h3>
              {skillGroups.map((group) => (
                <div key={group.id} className="memphis-skill">
                  <span className="memphis-skill-title">{group.title}</span>
                  <ul className="memphis-tags">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="memphis-footer">
          <p>
            {identity.school} · {identity.major} · {identity.period}
          </p>
          <p className="memphis-footer-en">{identity.schoolEn}</p>
        </footer>
      </main>
    </div>
  )
}
