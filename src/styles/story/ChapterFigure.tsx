import type { FigureKind } from '../../data/chapters'

/**
 * 每章一幅抽象图形。全部用 currentColor 描线，颜色交给外层容器决定。
 * 曲线类图形是按公式算出来的点，不是手抄的 path —— 改一次参数就能换一种形态。
 */

const SPIRAL_POINTS = Array.from({ length: 100 }, (_, i) => {
  const t = i / 99
  const angle = t * Math.PI * 4.2
  const radius = 5 + t * 47
  return `${(60 + Math.cos(angle) * radius).toFixed(1)},${(60 + Math.sin(angle) * radius).toFixed(1)}`
}).join(' ')

const WAVE_POINTS = Array.from({ length: 72 }, (_, i) => {
  const t = i / 71
  const x = t * 116 + 2
  const y = 60 + Math.sin(t * Math.PI * 3.4) * 24 * (1 - t * 0.25)
  return `${x.toFixed(1)},${y.toFixed(1)}`
}).join(' ')

const HORIZON_POINTS = Array.from({ length: 72 }, (_, i) => {
  const t = i / 71
  const x = t * 116 + 2
  const y = 78 + Math.cos(t * Math.PI * 2.6) * 13
  return `${x.toFixed(1)},${y.toFixed(1)}`
}).join(' ')

function figureFor(kind: FigureKind) {
  switch (kind) {
    case 'point':
      return (
        <>
          <circle cx="60" cy="60" r="4" fill="currentColor" stroke="none" />
          <circle cx="60" cy="60" r="18" />
          <circle cx="60" cy="60" r="33" />
          <circle cx="60" cy="60" r="47" strokeDasharray="2 5" />
        </>
      )

    case 'spiral':
      return (
        <>
          <polyline points={SPIRAL_POINTS} />
          <circle cx="60" cy="60" r="2.5" fill="currentColor" stroke="none" />
        </>
      )

    case 'grid':
      return (
        <>
          {Array.from({ length: 16 }, (_, i) => {
            const col = i % 4
            const row = Math.floor(i / 4)
            const filled = [0, 5, 9, 10, 15].includes(i)
            return (
              <rect
                key={i}
                x={10 + col * 26}
                y={10 + row * 26}
                width="20"
                height="20"
                fill={filled ? 'currentColor' : 'none'}
              />
            )
          })}
        </>
      )

    case 'spark':
      return (
        <>
          <circle cx="60" cy="60" r="7" />
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2
            const inner = 14
            const outer = i % 3 === 0 ? 50 : 36
            return (
              <line
                key={i}
                x1={(60 + Math.cos(angle) * inner).toFixed(1)}
                y1={(60 + Math.sin(angle) * inner).toFixed(1)}
                x2={(60 + Math.cos(angle) * outer).toFixed(1)}
                y2={(60 + Math.sin(angle) * outer).toFixed(1)}
              />
            )
          })}
        </>
      )

    case 'wave':
      return (
        <>
          <line x1="2" y1="60" x2="118" y2="60" strokeDasharray="2 4" opacity="0.4" />
          <polyline points={WAVE_POINTS} />
        </>
      )

    case 'lens':
      return (
        <>
          <circle cx="46" cy="60" r="32" />
          <circle cx="74" cy="60" r="32" />
          <path d="M60 33.5a32 32 0 0 0 0 53 32 32 0 0 0 0-53Z" fill="currentColor" opacity="0.22" stroke="none" />
        </>
      )

    case 'nodes':
      return (
        <>
          {[
            [22, 30],
            [58, 20],
            [96, 40],
            [38, 66],
            [78, 76],
            [58, 102],
          ].map(([x, y], i) => (
            <line
              key={`l${i}`}
              x1={x}
              y1={y}
              x2={58}
              y2={60}
              opacity="0.5"
            />
          ))}
          {[
            [22, 30],
            [58, 20],
            [96, 40],
            [38, 66],
            [78, 76],
            [58, 102],
          ].map(([x, y], i) => (
            <circle key={`n${i}`} cx={x} cy={y} r={i === 0 ? 6 : 4} fill="currentColor" stroke="none" />
          ))}
          <circle cx="58" cy="60" r="7" />
        </>
      )

    case 'branch':
      return (
        <>
          <line x1="60" y1="112" x2="60" y2="70" />
          <line x1="60" y1="70" x2="30" y2="40" />
          <line x1="60" y1="70" x2="90" y2="40" />
          <line x1="30" y1="40" x2="16" y2="16" />
          <line x1="30" y1="40" x2="44" y2="16" />
          <line x1="90" y1="40" x2="76" y2="16" />
          <line x1="90" y1="40" x2="104" y2="16" />
          {[
            [16, 16],
            [44, 16],
            [76, 16],
            [104, 16],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="currentColor" stroke="none" />
          ))}
          <circle cx="60" cy="70" r="4" fill="currentColor" stroke="none" />
          <circle cx="30" cy="40" r="3.5" fill="currentColor" stroke="none" />
          <circle cx="90" cy="40" r="3.5" fill="currentColor" stroke="none" />
        </>
      )

    case 'orbit':
      return (
        <>
          <circle cx="60" cy="60" r="6" fill="currentColor" stroke="none" />
          <ellipse cx="60" cy="60" rx="48" ry="18" />
          <ellipse cx="60" cy="60" rx="32" ry="48" transform="rotate(28 60 60)" />
          <circle cx="108" cy="60" r="4" fill="currentColor" stroke="none" />
          <circle cx="84" cy="17" r="3.5" fill="currentColor" stroke="none" />
        </>
      )

    case 'ratio':
      return (
        <>
          <rect x="8" y="26" width="104" height="18" />
          <rect x="8" y="52" width="66" height="18" />
          <rect x="8" y="78" width="88" height="18" />
          <rect x="8" y="26" width="104" height="18" fill="currentColor" opacity="0.2" stroke="none" />
          <rect x="8" y="52" width="66" height="18" fill="currentColor" opacity="0.2" stroke="none" />
          <rect x="8" y="78" width="88" height="18" fill="currentColor" opacity="0.2" stroke="none" />
        </>
      )

    case 'horizon':
      return (
        <>
          <line x1="2" y1="78" x2="118" y2="78" />
          <polyline points={HORIZON_POINTS} opacity="0.55" />
          <circle cx="60" cy="44" r="21" />
          <path d="M39 44a21 21 0 0 1 42 0Z" fill="currentColor" opacity="0.22" stroke="none" />
        </>
      )

    case 'arrow':
      return (
        <>
          <line x1="22" y1="98" x2="92" y2="28" />
          <polyline points="62,24 96,24 96,58" />
          <circle cx="22" cy="98" r="4" fill="currentColor" stroke="none" />
        </>
      )
  }
}

export function ChapterFigure({ kind }: { kind: FigureKind }) {
  return (
    <svg
      className="story-figure"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {figureFor(kind)}
    </svg>
  )
}
