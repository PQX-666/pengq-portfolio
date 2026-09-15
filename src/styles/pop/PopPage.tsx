import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { RevealText } from '../../components/RevealText'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapterById, chapterGroups } from '../../data/chapters'
import { awards, experiences, identity, metrics, skillGroups } from '../../data/profile'
import './pop.css'

/** 不等分分镜：四格按 4 / 3 / 3 / 2 分配十二栏 */
const SPANS = ['pop-span-wide', 'pop-span-mid', 'pop-span-mid', 'pop-span-narrow'] as const

/** 24 顶点的爆炸星形：长短半径交替，就是漫画里的"砰" */
const BURST = Array.from({ length: 24 }, (_, i) => {
  const radius = i % 2 === 0 ? 50 : 33
  const angle = (Math.PI * i) / 12 - Math.PI / 2
  return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`
}).join(' ')

function Burst() {
  return (
    <svg className="pop-burst" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon
        points={BURST}
        fill="#ffd400"
        stroke="#111111"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text className="pop-burst-word" x="50" y="60" textAnchor="middle">
        POW!
      </text>
    </svg>
  )
}

export default function PopPage() {
  return (
    <div className="pop-root">
      <TopProgress />

      <header className="pop-topbar">
        <BackToHub className="pop-back" />
        <span className="pop-stamp">POP COMIC · 09</span>
      </header>

      <main id="main" className="pop-shell">
        <section className="pop-hero">
          <div>
            <p className="pop-kicker">
              {identity.nameEn} / {identity.majorEn}
            </p>

            <h1 className="pop-name">{identity.name}</h1>

            <RevealText className="pop-position" text={identity.position} split="none" />

            <p className="pop-bubble">{identity.motto}</p>
          </div>

          <div className="pop-hero-art" aria-hidden="true">
            <span className="pop-hero-halftone" />
            <Burst />
          </div>
        </section>

        <section className="pop-metrics" aria-label="关键数据">
          {metrics.map((metric, i) => (
            <article key={metric.id} className={`pop-metric ${SPANS[i % SPANS.length]}`}>
              <span className="pop-metric-value">
                <Counter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </span>
              <span className="pop-metric-label">{metric.label}</span>
              <span className="pop-metric-en">{metric.labelEn}</span>
            </article>
          ))}
        </section>

        <section className="pop-block" aria-labelledby="pop-exp">
          <div className="pop-block-head">
            <h2 id="pop-exp" className="pop-h2">
              经历
              <span className="pop-h2-en">EXPERIENCE</span>
            </h2>
            <span className="pop-ono" aria-hidden="true">
              ZAP!
            </span>
          </div>

          <ul className="pop-panels">
            {experiences.map((item, i) => (
              <li key={item.id} className="pop-panel">
                <div className="pop-panel-head">
                  <span className="pop-panel-no">
                    PANEL {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pop-panel-cat">{item.category}</span>
                </div>

                <h3 className="pop-panel-role">{item.role}</h3>
                <p className="pop-panel-org">
                  {item.org} · {item.period}
                </p>

                <p className="pop-bubble">{item.summary}</p>

                <ul className="pop-tags">
                  {item.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>

                <SectionExpand label="展开职责">
                  <ul className="pop-duties">
                    {item.duties.map((duty) => (
                      <li key={duty}>{duty}</li>
                    ))}
                  </ul>
                </SectionExpand>
              </li>
            ))}
          </ul>
        </section>

        {chapterGroups.map((group) => (
          <section key={group.id} className="pop-block" aria-labelledby={`pop-${group.id}`}>
            <div className="pop-block-head">
              <h2 id={`pop-${group.id}`} className="pop-h2">
                {group.title}
                <span className="pop-h2-en">{group.titleEn}</span>
              </h2>
            </div>

            <ul className="pop-chapters">
              {group.chapterIds.map((chapterId) => {
                const chapter = chapterById(chapterId)
                if (!chapter) return null

                return (
                  <li key={chapter.id} className="pop-chapter">
                    <div className="pop-chapter-head">
                      <span className="pop-chapter-index">{chapter.index}</span>
                      <div>
                        <h3 className="pop-chapter-title">{chapter.title}</h3>
                        <span className="pop-chapter-en">{chapter.titleEn}</span>
                      </div>
                      <span className="pop-chapter-period">{chapter.period}</span>
                    </div>

                    <p className="pop-chapter-lead">{chapter.lead}</p>

                    <SectionExpand label="读全文">
                      {chapter.body.map((paragraph, pi) => (
                        <p key={pi} className="pop-para">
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

        <section className="pop-block" aria-labelledby="pop-more">
          <div className="pop-block-head">
            <h2 id="pop-more" className="pop-h2">
              其他
              <span className="pop-h2-en">ALSO</span>
            </h2>
            <span className="pop-ono" aria-hidden="true">
              BAM!
            </span>
          </div>

          <div className="pop-split">
            <div className="pop-card pop-card-yellow">
              <h3 className="pop-card-title">荣誉</h3>
              <ul className="pop-list">
                {awards.map((award) => (
                  <li key={award.id}>
                    <span className="pop-list-level">{award.level}</span>
                    {award.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pop-card pop-card-red">
              <h3 className="pop-card-title">能力</h3>
              {skillGroups.map((group) => (
                <div key={group.id} className="pop-skill">
                  <span className="pop-skill-title">{group.title}</span>
                  <ul className="pop-tags">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="pop-footer">
          <p>
            {identity.school} · {identity.major} · {identity.period}
          </p>
          <p className="pop-footer-en">{identity.schoolEn}</p>
        </footer>
      </main>
    </div>
  )
}
