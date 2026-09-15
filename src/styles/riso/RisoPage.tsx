import type { CSSProperties } from 'react'
import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { RevealText } from '../../components/RevealText'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapterById, chapterGroups } from '../../data/chapters'
import { awards, experiences, identity, metrics, skillGroups } from '../../data/profile'
import './riso.css'

/** 墨条长度逐张不同，模拟上墨量不均 */
const BARS = ['34%', '58%', '44%', '72%', '38%', '62%'] as const
/** 卡面只用粉与绿：蓝面压墨字只有 3.8:1，够不到正文门槛 */
const CARD_TONES = ['riso-tone-pink', 'riso-tone-green'] as const
/** 序号的错位层三色轮转 —— 那层是装饰性的边缘，不承载信息 */
const INDEX_TONES = ['riso-tone-pink', 'riso-tone-blue', 'riso-tone-green'] as const

const bar = (i: number) => ({ '--bar': BARS[i % BARS.length] }) as CSSProperties

export default function RisoPage() {
  return (
    <div className="riso-root">
      <TopProgress />

      <header className="riso-topbar">
        <BackToHub className="riso-back" />
        <span className="riso-stamp">RISOGRAPH · 10</span>
      </header>

      <main id="main" className="riso-shell">
        <section className="riso-hero">
          <div>
            <p className="riso-kicker">
              {identity.nameEn} / {identity.majorEn}
            </p>

            <h1 className="riso-name">
              {identity.name}
              <span className="riso-plate-text riso-plate-text-pink" aria-hidden="true">
                {identity.name}
              </span>
              <span className="riso-plate-text riso-plate-text-blue" aria-hidden="true">
                {identity.name}
              </span>
            </h1>

            <RevealText className="riso-position" text={identity.position} split="none" />

            <p className="riso-motto">{identity.motto}</p>
          </div>

          {/* 三块专色网屏互相重叠：重叠处不是叠了两层色，是长出了第三种颜色 */}
          <div className="riso-plates" aria-hidden="true">
            <span className="riso-plate riso-plate-pink" />
            <span className="riso-plate riso-plate-blue" />
            <span className="riso-plate riso-plate-green" />
            <span className="riso-plate riso-plate-solid" />
            <span className="riso-plate riso-plate-ring" />
          </div>
        </section>

        <section className="riso-metrics" aria-label="关键数据">
          {metrics.map((metric) => (
            <article key={metric.id} className="riso-metric">
              <span className="riso-metric-value">
                <Counter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </span>
              <span className="riso-metric-label">{metric.label}</span>
              <span className="riso-metric-en">{metric.labelEn}</span>
            </article>
          ))}
        </section>

        <section className="riso-block" aria-labelledby="riso-exp">
          <h2 id="riso-exp" className="riso-h2">
            经历
            <span className="riso-h2-en">EXPERIENCE</span>
          </h2>

          <ul className="riso-cards">
            {experiences.map((item, i) => (
              <li
                key={item.id}
                className={`riso-card ${CARD_TONES[i % CARD_TONES.length]}`}
                style={bar(i)}
              >
                <div className="riso-card-head">
                  <span className="riso-card-cat">{item.category}</span>
                  <span className="riso-card-period">{item.period}</span>
                </div>

                <h3 className="riso-card-role">{item.role}</h3>
                <p className="riso-card-org">{item.org}</p>
                <p className="riso-card-summary">{item.summary}</p>

                <ul className="riso-tags">
                  {item.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>

                <SectionExpand label="展开职责">
                  <ul className="riso-duties">
                    {item.duties.map((duty) => (
                      <li key={duty}>{duty}</li>
                    ))}
                  </ul>
                </SectionExpand>
              </li>
            ))}
          </ul>
        </section>

        {chapterGroups.map((group, groupIndex) => (
          <section key={group.id} className="riso-block" aria-labelledby={`riso-${group.id}`}>
            <h2 id={`riso-${group.id}`} className="riso-h2">
              {group.title}
              <span className="riso-h2-en">{group.titleEn}</span>
            </h2>

            <ul className="riso-chapters">
              {group.chapterIds.map((chapterId, i) => {
                const chapter = chapterById(chapterId)
                if (!chapter) return null

                return (
                  <li
                    key={chapter.id}
                    className={`riso-chapter ${INDEX_TONES[(groupIndex + i) % INDEX_TONES.length]}`}
                  >
                    <div className="riso-chapter-head">
                      <span className="riso-chapter-index">
                        {chapter.index}
                        <span className="riso-plate-text" aria-hidden="true">
                          {chapter.index}
                        </span>
                      </span>
                      <div>
                        <h3 className="riso-chapter-title">{chapter.title}</h3>
                        <span className="riso-chapter-en">{chapter.titleEn}</span>
                      </div>
                      <span className="riso-chapter-period">{chapter.period}</span>
                    </div>

                    <p className="riso-chapter-lead">{chapter.lead}</p>

                    <SectionExpand label="读全文">
                      {chapter.body.map((paragraph, pi) => (
                        <p key={pi} className="riso-para">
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

        <section className="riso-block" aria-labelledby="riso-more">
          <h2 id="riso-more" className="riso-h2">
            其他
            <span className="riso-h2-en">ALSO</span>
          </h2>

          <div className="riso-split">
            <div className="riso-panel riso-panel-green">
              <h3 className="riso-panel-title">荣誉</h3>
              <ul className="riso-list">
                {awards.map((award) => (
                  <li key={award.id}>
                    <span className="riso-list-level">{award.level}</span>
                    {award.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="riso-panel riso-panel-paper">
              <h3 className="riso-panel-title">能力</h3>
              {skillGroups.map((group) => (
                <div key={group.id} className="riso-skill">
                  <span className="riso-skill-title">{group.title}</span>
                  <ul className="riso-tags">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="riso-footer">
          <p>
            {identity.school} · {identity.major} · {identity.period}
          </p>
          <p className="riso-footer-en">{identity.schoolEn}</p>
        </footer>
      </main>
    </div>
  )
}
