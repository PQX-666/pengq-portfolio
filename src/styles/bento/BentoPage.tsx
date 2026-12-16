import { BackToHub } from '../../components/BackToHub'
import { Counter } from '../../components/Counter'
import { SectionExpand } from '../../components/SectionExpand'
import { TopProgress } from '../../components/TopProgress'
import {
  experiences,
  identity,
  interests,
  metrics,
  readings,
  skillGroups,
  values,
} from '../../data/profile'
import { BentoCard, BentoLabel } from './BentoCard'
import './bento.css'

const metricOf = (id: string) => metrics.find((m) => m.id === id)!
const experienceOf = (id: string) => experiences.find((e) => e.id === id)!

export default function BentoPage() {
  const gpa = metricOf('gpa')
  const rank = metricOf('rank')
  const team = metricOf('team')
  const stage = metricOf('stage')

  const aiEdu = experienceOf('ai-edu')
  const lab = experienceOf('lab')
  const monitor = experienceOf('monitor')
  const freshman = experienceOf('freshman')

  return (
    <div className="bento-root">
      <div className="bento-glow" aria-hidden="true" />
      <div className="bento-noise" aria-hidden="true" />
      <TopProgress />

      <main id="main" className="bento-shell">
        <div className="bento-bar">
          <BackToHub className="bento-back" />
          <span>BENTO · 03</span>
        </div>

        <div className="bento-grid">
          {/* 个人信息主卡 */}
          <BentoCard area="me" className="bento-card-me">
            <div className="bento-me-top">
              <div className="bento-avatar" aria-hidden="true">
                辰
              </div>
              <div>
                <div className="bento-name-row">
                  <h1 className="bento-name">{identity.name}</h1>
                </div>
                <p className="bento-name-en">{identity.nameEn}</p>
              </div>
            </div>

            <p className="bento-body">{identity.position}</p>

            <div className="bento-chips">
              {identity.directions.map((direction, i) => (
                <span
                  key={direction}
                  className={`bento-chip${i === 0 ? ' bento-chip-accent' : ''}`}
                >
                  {direction}
                </span>
              ))}
            </div>

            <p className="bento-note">
              {identity.school} · {identity.major} · {identity.period} · {identity.hometown}
            </p>
          </BentoCard>

          {/* 数据卡 */}
          <BentoCard area="gpa">
            <BentoLabel>{gpa.labelEn}</BentoLabel>
            <span className="bento-big">
              <Counter value={gpa.value} decimals={gpa.decimals} />
            </span>
            <span className="bento-note">{gpa.label}</span>
          </BentoCard>

          <BentoCard area="rank">
            <BentoLabel>{rank.labelEn}</BentoLabel>
            <span className="bento-big">
              <Counter value={rank.value} prefix={rank.prefix} suffix={rank.suffix} />
            </span>
            <span className="bento-note">{rank.label}</span>
          </BentoCard>

          {/* AI 教育项目 —— 核心大卡 */}
          <BentoCard area="aiedu">
            <BentoLabel>核心项目 · {aiEdu.category}</BentoLabel>
            <h2 className="bento-title">{aiEdu.role}</h2>
            <p className="bento-body">{aiEdu.summary}</p>

            <div className="bento-chips">
              {aiEdu.keywords.map((keyword) => (
                <span key={keyword} className="bento-chip">
                  {keyword}
                </span>
              ))}
            </div>

            <SectionExpand label="展开项目职责">
              <ul className="bento-list">
                {aiEdu.duties.map((duty) => (
                  <li key={duty}>{duty}</li>
                ))}
              </ul>
            </SectionExpand>
          </BentoCard>

          {/* 团队与角色 */}
          <BentoCard area="team">
            <BentoLabel>{team.labelEn}</BentoLabel>
            <span className="bento-big">
              <Counter value={team.value} suffix={team.suffix} />
            </span>
            <span className="bento-note">{team.label}</span>
          </BentoCard>

          <BentoCard area="monitor">
            <BentoLabel>学生工作</BentoLabel>
            <h3 className="bento-title">{monitor.role}</h3>
            <p className="bento-note">{monitor.summary}</p>
          </BentoCard>

          <BentoCard area="lab">
            <BentoLabel>技术实践</BentoLabel>
            <h3 className="bento-title">{lab.org}</h3>
            <p className="bento-note">{lab.summary}</p>
            <div className="bento-chips">
              {lab.keywords.map((keyword) => (
                <span key={keyword} className="bento-chip">
                  {keyword}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* 表达与新生服务 */}
          <BentoCard area="speak">
            <BentoLabel>{stage.labelEn}</BentoLabel>
            <span className="bento-big">
              <Counter value={stage.value} suffix={stage.suffix} />
            </span>
            <span className="bento-note">
              {stage.label} —— 主题演讲、即兴表达、舞台呈现、故事化表达。
            </span>
          </BentoCard>

          <BentoCard area="freshman">
            <BentoLabel>利他实践</BentoLabel>
            <h3 className="bento-title">{freshman.role}</h3>
            <p className="bento-note">{freshman.summary}</p>
            <SectionExpand label="展开在做的事">
              <ul className="bento-list">
                {freshman.duties.map((duty) => (
                  <li key={duty}>{duty}</li>
                ))}
              </ul>
            </SectionExpand>
          </BentoCard>

          {/* 价值观 */}
          <BentoCard area="values">
            <BentoLabel>价值观</BentoLabel>
            <ul className="bento-list">
              {values.map((value) => (
                <li key={value.id}>
                  <span>
                    <span className="bento-value-title">
                      {value.title} · {value.titleEn}
                    </span>
                    <br />
                    {value.body}
                  </span>
                </li>
              ))}
            </ul>
          </BentoCard>

          <BentoCard area="life">
            <BentoLabel>运动</BentoLabel>
            <div className="bento-chips">
              {interests.map((item) => (
                <span key={item.id} className="bento-chip" title={item.detail}>
                  {item.label}
                </span>
              ))}
            </div>
            <BentoLabel>阅读方向</BentoLabel>
            <div className="bento-chips">
              {readings.map((reading) => (
                <span key={reading} className="bento-chip">
                  {reading}
                </span>
              ))}
            </div>
          </BentoCard>

          <BentoCard area="skills">
            <BentoLabel>能力结构</BentoLabel>
            <div className="bento-skills">
              {skillGroups.map((group) => (
                <div key={group.id} className="bento-skills-group">
                  <span className="bento-label">{group.title}</span>
                  <div className="bento-chips">
                    {group.items.map((item) => (
                      <span key={item} className="bento-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </main>
    </div>
  )
}
