import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import { chapters } from '../../data/chapters'
import { experiences, identity, metrics } from '../../data/profile'
import { styles } from '../../data/styles'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { NebulaCanvas } from './NebulaCanvas'
import './deepspace.css'

export default function DeepSpacePage() {
  const reduced = usePrefersReducedMotion()
  const isNarrow = useMediaQuery('(max-width: 768px)')

  return (
    <div className="deepspace-root">
      <NebulaCanvas density={isNarrow ? 'lite' : 'full'} reduced={reduced} />
      <TopProgress />

      <main id="main" className="deepspace-shell">
        <div className="deepspace-bar">
          <BackToHub className="deepspace-back" />
          <span>DEEP SPACE · 01</span>
        </div>

        <header className="deepspace-hero">
          <div className="deepspace-kicker">
            <span>{identity.school}</span>
            <span>
              {identity.major} · {identity.degree}
            </span>
            <span>{identity.period}</span>
          </div>

          <h1 className="deepspace-name">{identity.name}</h1>
          <p className="deepspace-name-en">{identity.nameEn}</p>

          <p className="deepspace-position">{identity.position}</p>

          <span className="deepspace-scroll-hint">
            <ChevronDown size={16} aria-hidden="true" />
            向下滚动，镜头会向星云内部推进
          </span>
        </header>

        <section className="deepspace-section" aria-labelledby="metrics-heading">
          <div className="deepspace-section-head">
            <h2 id="metrics-heading" className="deepspace-section-title">
              四个数字
            </h2>
            <span className="deepspace-section-en">BY THE NUMBERS</span>
          </div>

          <div className="ds-metrics">
            {metrics.map((metric) => (
              <div className="ds-card" key={metric.id}>
                <span className="ds-card-label">{metric.labelEn}</span>
                <span className="ds-card-value">
                  <Counter
                    value={metric.value}
                    decimals={metric.decimals}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </span>
                <span className="ds-card-note">{metric.note}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="deepspace-section" aria-labelledby="direction-heading">
          <div className="deepspace-section-head">
            <h2 id="direction-heading" className="deepspace-section-title">
              我想去的方向
            </h2>
            <span className="deepspace-section-en">DIRECTION</span>
          </div>

          <div className="ds-card">
            <p className="ds-card-body" style={{ fontSize: '1.0625rem', marginTop: 0 }}>
              {identity.goal}
            </p>
            <div className="ds-keywords">
              {identity.directions.map((direction) => (
                <span className="ds-keyword" key={direction}>
                  {direction}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="deepspace-section" aria-labelledby="exp-heading">
          <div className="deepspace-section-head">
            <h2 id="exp-heading" className="deepspace-section-title">
              做过的事
            </h2>
            <span className="deepspace-section-en">EXPERIENCE</span>
          </div>

          <div className="ds-experiences">
            {experiences
              .filter((experience) => experience.highlight)
              .map((experience) => (
                <article className="ds-card" key={experience.id}>
                  <h3 className="ds-card-title">{experience.role}</h3>
                  <p className="ds-card-org">
                    {experience.org} · {experience.period}
                  </p>
                  <p className="ds-card-body">{experience.summary}</p>

                  <div className="ds-keywords">
                    {experience.keywords.map((keyword) => (
                      <span className="ds-keyword" key={keyword}>
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <SectionExpand label="展开职责">
                    <ul className="ds-duties">
                      {experience.duties.map((duty) => (
                        <li key={duty}>{duty}</li>
                      ))}
                    </ul>
                  </SectionExpand>
                </article>
              ))}
          </div>
        </section>

        <section className="deepspace-section" aria-labelledby="chapters-heading">
          <div className="deepspace-section-head">
            <h2 id="chapters-heading" className="deepspace-section-title">
              十二个章节
            </h2>
            <span className="deepspace-section-en">
              慢慢读的话，去 <Link to="/story" style={{ color: 'inherit' }}>SCROLL STORY</Link>
            </span>
          </div>

          <div className="ds-chapters">
            {chapters.map((chapter) => (
              <article className="ds-chapter" key={chapter.id}>
                <span className="ds-chapter-index">{chapter.index}</span>
                <h3 className="ds-chapter-title">{chapter.title}</h3>
                <p className="ds-chapter-lead">{chapter.lead}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="deepspace-outro">
          <p className="deepspace-goal">{identity.motto}</p>
          <p className="deepspace-motto">
            以上内容与另外四种风格出自同一份数据源。换一种视觉语言，同一个人可以读起来完全不同。
          </p>
          <nav className="deepspace-links" aria-label="其他风格">
            {styles
              .filter((style) => style.id !== 'deepspace')
              .map((style) => (
                <Link className="deepspace-link" key={style.id} to={style.path}>
                  {style.index} · {style.name} / {style.nameEn}
                </Link>
              ))}
          </nav>
        </section>
      </main>
    </div>
  )
}
