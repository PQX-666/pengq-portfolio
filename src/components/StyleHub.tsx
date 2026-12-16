import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { identity, metrics } from '../data/profile'
import type { StyleMeta } from '../data/styles'
import { styleById } from '../data/styles'
import { Counter } from './Counter'
import { miniPreviews } from './StylePreviews'
import '../styles/hub.css'

/** 亮色组沿用暗色组的节奏：一张通栏做主视觉，其余四张 2×2。 */
const spanClass: Record<StyleMeta['id'], string> = {
  deepspace: 'md:col-span-2 lg:col-span-6',
  terminal: 'md:col-span-2 lg:col-span-3',
  bento: 'lg:col-span-3',
  swiss: 'lg:col-span-3',
  story: 'md:col-span-2 lg:col-span-3',
  brutalism: 'md:col-span-2 lg:col-span-6',
  memphis: 'md:col-span-1 lg:col-span-3',
  bauhaus: 'md:col-span-1 lg:col-span-3',
  pop: 'md:col-span-1 lg:col-span-3',
  riso: 'md:col-span-1 lg:col-span-3',
}

const previewClass: Record<StyleMeta['id'], string> = {
  deepspace: 'aspect-16/9 lg:aspect-21/7',
  terminal: 'aspect-16/10',
  bento: 'aspect-16/10',
  swiss: 'aspect-16/10',
  story: 'aspect-16/10',
  brutalism: 'aspect-16/9 lg:aspect-21/7',
  memphis: 'aspect-16/10',
  bauhaus: 'aspect-16/10',
  pop: 'aspect-16/10',
  riso: 'aspect-16/10',
}

const DARK_IDS: StyleMeta['id'][] = ['deepspace', 'terminal', 'bento', 'swiss', 'story']
const LIGHT_IDS: StyleMeta['id'][] = ['brutalism', 'memphis', 'bauhaus', 'pop', 'riso']

function StyleCard({ style }: { style: StyleMeta }) {
  const Preview = miniPreviews[style.id]

  return (
    <li className={spanClass[style.id]}>
      <Link
        to={style.path}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-[transform,border-color,background-color] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
        style={{ '--accent': style.accent } as CSSProperties}
      >
        <div className={`${previewClass[style.id]} overflow-hidden`}>
          <Preview />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-baseline gap-3">
            <span
              className="text-xs font-medium tracking-[0.18em]"
              style={{ color: style.accent }}
            >
              {style.index}
            </span>
            <span className="text-lg font-semibold tracking-tight">{style.name}</span>
            <span className="text-[0.6875rem] tracking-[0.2em] text-white/56 uppercase">
              {style.nameEn}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              className="ml-auto shrink-0 text-white/56 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/85"
            />
          </div>

          <p className="text-sm text-white/72">{style.tagline}</p>

          <p className="text-sm leading-relaxed text-white/62">{style.description}</p>

          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {style.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/10 px-2.5 py-1 text-[0.6875rem] text-white/62"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </li>
  )
}

function StyleGroup({
  id,
  heading,
  note,
  ids,
}: {
  id: string
  heading: string
  note: string
  ids: StyleMeta['id'][]
}) {
  return (
    <div className="mt-14" aria-labelledby={`group-${id}`}>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 id={`group-${id}`} className="text-lg font-semibold tracking-tight">
          {heading}
        </h3>
        <p className="text-xs tracking-[0.18em] text-white/56 uppercase">{note}</p>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {ids.map((styleId) => (
          <StyleCard key={styleId} style={styleById(styleId)} />
        ))}
      </ul>
    </div>
  )
}

export function StyleHub() {
  return (
    <main id="main" className="relative mx-auto max-w-[1400px] px-6 pb-24 sm:px-10">
      {/* 背景光晕 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(90% 60% at 12% -10%, rgba(109,93,252,0.20) 0%, transparent 60%),' +
            'radial-gradient(70% 50% at 92% 4%, rgba(34,211,238,0.13) 0%, transparent 60%)',
        }}
      />

      <header className="pt-20 pb-24 sm:pt-28">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.22em] text-white/62 uppercase">
          <span>{identity.nameEn}</span>
          <span aria-hidden="true" className="h-px w-6 bg-white/25" />
          <span>
            {identity.major} · {identity.school}
          </span>
        </div>

        <h1 className="mt-8 text-[clamp(3.25rem,12vw,9.5rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
          {identity.name}
        </h1>

        <p className="mt-10 max-w-[46ch] text-lg leading-relaxed text-white/70 sm:text-xl">
          {identity.position}
        </p>

        <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/62">
          {identity.motto}
        </p>

        <nav aria-label="我的作品" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm">
          <a className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black hover:bg-cyan-100" href="https://pqx-666.github.io/">
            浏览全部作品 <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="text-white/80 hover:text-cyan-200" href="https://pqx-666.github.io/computer-knowledge-atlas/">知途 · 计算机学习地图 ↗</a>
          <a className="text-white/80 hover:text-cyan-200" href="https://pqx-666.github.io/root-word-weave/">词根织网 ↗</a>
          <a className="text-white/80 hover:text-cyan-200" href="https://github.com/PQX-666">GitHub ↗</a>
        </nav>

        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <li key={metric.id} className="flex flex-col gap-1.5">
              <span className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none font-semibold tracking-tight">
                <Counter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </span>
              <span className="text-xs tracking-[0.16em] text-white/56 uppercase">
                {metric.labelEn}
              </span>
              <span className="text-sm text-white/72">{metric.label}</span>
            </li>
          ))}
        </ul>
      </header>

      <section aria-labelledby="styles-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <h2 id="styles-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            同一个人的十种诠释
          </h2>
          <p className="text-xs tracking-[0.18em] text-white/56 uppercase">
            十种风格 · 一份数据源 · 表现与内容分离
          </p>
        </div>

        <StyleGroup
          id="dark"
          heading="暗色系"
          note="星云 · 终端 · 玻璃 · 铅字 · 时间轴"
          ids={DARK_IDS}
        />
        <StyleGroup
          id="light"
          heading="亮色系"
          note="描边 · 贴纸 · 三原色 · 分镜 · 专色叠印"
          ids={LIGHT_IDS}
        />
      </section>

      <footer className="mt-24 border-t border-white/10 pt-8 text-sm text-white/56">
        <p>
          {identity.school} · {identity.major} · {identity.period}
        </p>
        <p className="mt-2">
          十个页面消费同一份 <code className="text-white/72">src/data/profile.ts</code>
          ，内容完全一致，呈现完全不同。
        </p>
      </footer>
    </main>
  )
}
