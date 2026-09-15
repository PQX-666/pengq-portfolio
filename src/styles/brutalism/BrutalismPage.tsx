import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { RevealText } from '../../components/RevealText'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapters } from '../../data/chapters'
import { awards, experiences, identity, metrics, skillGroups } from '../../data/profile'
import './brutalism.css'

export default function BrutalismPage() {
  return (
    <div className="brutal-root">
      <TopProgress />

      <header className="brutal-topbar">
        <BackToHub className="brutal-back" />
        <span className="brutal-stamp">NEO-BRUTALISM · 06</span>
      </header>

      <main id="main" className="brutal-shell">
        <section className="brutal-hero">
          <p className="brutal-kicker">
            {identity.nameEn} — {identity.majorEn}
          </p>

          <h1 className="brutal-name">{identity.name}</h1>

          <div className="brutal-hero-body">
            <RevealText className="brutal-position" text={identity.position} split="none" />
            <p className="brutal-motto">{identity.motto}</p>
          </div>

          <p className="brutal-goal">{identity.goal}</p>
        </section>

        <section className="brutal-metrics" aria-label="关键数据">
          {metrics.map((metric) => (
            <article key={metric.id} className="brutal-metric">
              <span className="brutal-metric-value">
                <Counter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </span>
              <span className="brutal-metric-label">{metric.label}</span>
              <span className="brutal-metric-label-en">{metric.labelEn}</span>
            </article>
          ))}
        </section>

        <section className="brutal-block" aria-labelledby="brutal-exp">
          <h2 id="brutal-exp" className="brutal-h2">
            经历
            <span className="brutal-h2-en">EXPERIENCE</span>
          </h2>

          <ul className="brutal-cards">
            {experiences.map((item) => (
              <li key={item.id} className="brutal-card">
                <div className="brutal-card-head">
                  <span className="brutal-card-cat">{item.category}</span>
                  <span className="brutal-card-period">{item.period}</span>
                </div>

                <h3 className="brutal-card-role">{item.role}</h3>
                <p className="brutal-card-org">{item.org}</p>
                <p className="brutal-card-summary">{item.summary}</p>

                <ul className="brutal-tags">
                  {item.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>

                <SectionExpand label="展开职责">
                  <ul className="brutal-duties">
                    {item.duties.map((duty) => (
                      <li key={duty}>{duty}</li>
                    ))}
                  </ul>
                </SectionExpand>
              </li>
            ))}
          </ul>
        </section>

        <section className="brutal-block" aria-labelledby="brutal-chapters">
          <h2 id="brutal-chapters" className="brutal-h2">
            全文
            <span className="brutal-h2-en">IN FULL</span>
          </h2>

          <ul className="brutal-chapters">
            {chapters.map((chapter) => (
              <li key={chapter.id} className="brutal-chapter">
                <div className="brutal-chapter-head">
                  <span className="brutal-chapter-index">{chapter.index}</span>
                  <div>
                    <h3 className="brutal-chapter-title">{chapter.title}</h3>
                    <span className="brutal-chapter-en">{chapter.titleEn}</span>
                  </div>
                </div>

                <p className="brutal-chapter-lead">{chapter.lead}</p>

                <SectionExpand label="读全文">
                  {chapter.body.map((paragraph, i) => (
                    <p key={i} className="brutal-para">
                      {paragraph}
                    </p>
                  ))}
                </SectionExpand>
              </li>
            ))}
          </ul>
        </section>

        <section className="brutal-block" aria-labelledby="brutal-more">
          <h2 id="brutal-more" className="brutal-h2">
            其他
            <span className="brutal-h2-en">ALSO</span>
          </h2>

          <div className="brutal-split">
            <div className="brutal-panel brutal-panel-yellow">
              <h3 className="brutal-panel-title">荣誉</h3>
              <ul className="brutal-list">
                {awards.map((award) => (
                  <li key={award.id}>
                    <span className="brutal-list-level">{award.level}</span>
                    {award.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="brutal-panel brutal-panel-pink">
              <h3 className="brutal-panel-title">能力</h3>
              {skillGroups.map((group) => (
                <div key={group.id} className="brutal-skill">
                  <span className="brutal-skill-title">{group.title}</span>
                  <ul className="brutal-tags">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="brutal-footer">
          <p>
            {identity.school} · {identity.major} · {identity.period}
          </p>
          <p className="brutal-footer-en">{identity.schoolEn}</p>
        </footer>
      </main>
    </div>
  )
}
