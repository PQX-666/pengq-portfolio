import { useEffect, useRef, useState } from 'react'
import { useTypewriter } from '../hooks/useTypewriter'

/**
 * 首页五张卡片的微缩动效。
 *
 * 刻意不使用 three.js —— 首页必须保持轻量，重量级的 WebGL 只在进入 /deepspace
 * 时才下载。这里用 2D canvas + CSS 达到同样的观感。
 */

export function MiniDeepSpace() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let stars: { x: number; y: number; z: number }[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = Array.from({ length: 64 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.3 + Math.random() * 0.7,
      }))
    }

    const render = () => {
      ctx.clearRect(0, 0, w, h)

      const nebulaA = ctx.createRadialGradient(w * 0.28, h * 0.68, 0, w * 0.28, h * 0.68, w * 0.6)
      nebulaA.addColorStop(0, 'rgba(109,93,252,0.6)')
      nebulaA.addColorStop(1, 'rgba(109,93,252,0)')
      ctx.fillStyle = nebulaA
      ctx.fillRect(0, 0, w, h)

      const nebulaB = ctx.createRadialGradient(w * 0.76, h * 0.3, 0, w * 0.76, h * 0.3, w * 0.5)
      nebulaB.addColorStop(0, 'rgba(34,211,238,0.45)')
      nebulaB.addColorStop(1, 'rgba(34,211,238,0)')
      ctx.fillStyle = nebulaB
      ctx.fillRect(0, 0, w, h)

      for (const s of stars) {
        s.y += s.z * (reduced ? 0 : 0.26)
        if (s.y > h + 4) {
          s.y = -4
          s.x = Math.random() * w
        }
        ctx.globalAlpha = 0.2 + s.z * 0.75
        ctx.fillStyle = s.z > 0.78 ? '#cfe9ff' : '#ffffff'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.z * 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const loop = () => {
      render()
      raf = requestAnimationFrame(loop)
    }

    resize()
    if (reduced) render()
    else raf = requestAnimationFrame(loop)

    const observer = new ResizeObserver(() => {
      resize()
      if (reduced) render()
    })
    observer.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="mini-canvas" />
}

const TERMINAL_LOOP = [
  'whoami',
  'ls ~/chapters',
  'cat 04-AI教育.md',
  'ping future --long-term',
]

export function MiniTerminal() {
  const [step, setStep] = useState(0)
  const { text, done } = useTypewriter(TERMINAL_LOOP[step], { speed: 62 })

  useEffect(() => {
    if (!done) return
    const timer = window.setTimeout(
      () => setStep((s) => (s + 1) % TERMINAL_LOOP.length),
      1500,
    )
    return () => window.clearTimeout(timer)
  }, [done])

  return (
    <div className="mini-terminal">
      <span className="mini-terminal-line">
        <span className="mini-prompt">chenxuan@usts</span>
        <span className="mini-path">:~$</span>
        <span className="mini-typed">{text}</span>
        <span className="mini-caret" aria-hidden="true" />
      </span>
      <span className="mini-terminal-out">
        {step === 0 && '辰轩 · 软件工程 · 西南科技大学'}
        {step === 1 && '01-关于我.md  04-AI教育.md  07-推动者.md  …'}
        {step === 2 && '用 AI 把低效率学习交给机器，把时间还给创造。'}
        {step === 3 && 'reply from future: 还在路上，继续走。'}
      </span>
    </div>
  )
}

export function MiniBento() {
  return (
    <div className="mini-bento" aria-hidden="true">
      <div className="mini-bento-cell mb-size-a">
        <span className="mini-bento-big">4.23</span>
        <span className="mini-bento-cap">GPA</span>
      </div>
      <div className="mini-bento-cell mb-size-b" />
      <div className="mini-bento-cell mb-size-c" />
      <div className="mini-bento-cell mb-size-d" />
    </div>
  )
}

export function MiniSwiss() {
  return (
    <div className="mini-swiss" aria-hidden="true">
      <div className="mini-swiss-grid" />
      <span className="mini-swiss-index">04</span>
      <span className="mini-swiss-title">怎么学</span>
      <span className="mini-swiss-rule" />
      <span className="mini-swiss-body">
        为什么有的人花很多时间学习，最后效果却并不好？
      </span>
    </div>
  )
}

export function MiniStory() {
  return (
    <div className="mini-story" aria-hidden="true">
      <div className="mini-story-axis">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`mini-story-node${i < 3 ? ' is-past' : ''}${i === 2 ? ' is-now' : ''}`} />
        ))}
      </div>
      <div className="mini-story-panels">
        <span className="mini-story-card" />
        <span className="mini-story-card" />
        <span className="mini-story-card" />
      </div>
    </div>
  )
}

/* ── 亮色五连的微缩预览 ──────────────────────────────────
   这五种风格本身没有动效，靠图形语言取胜，所以预览是静态构成。 */

export function MiniBrutalism() {
  return (
    <div className="mini-brutal" aria-hidden="true">
      <span className="mini-brutal-block mb-brutal-a">
        <span className="mini-brutal-num">4.23</span>
        <span className="mini-brutal-cap">GPA</span>
      </span>
      <span className="mini-brutal-block mb-brutal-b" />
      <span className="mini-brutal-block mb-brutal-c" />
    </div>
  )
}

export function MiniMemphis() {
  return (
    <div className="mini-memphis" aria-hidden="true">
      <span className="mini-memphis-dots" />
      <span className="mini-memphis-circle" />
      <span className="mini-memphis-tri">
        <i />
      </span>
      <span className="mini-memphis-zig" />
    </div>
  )
}

export function MiniBauhaus() {
  return (
    <div className="mini-bauhaus" aria-hidden="true">
      <span className="mini-bauhaus-bar" />
      <span className="mini-bauhaus-half" />
      <span className="mini-bauhaus-tri" />
      <span className="mini-bauhaus-square" />
    </div>
  )
}

export function MiniPop() {
  return (
    <div className="mini-pop" aria-hidden="true">
      <span className="mini-pop-halftone" />
      <span className="mini-pop-bubble">我把学习</span>
      <span className="mini-pop-word">BOOM!</span>
    </div>
  )
}

export function MiniRiso() {
  return (
    <div className="mini-riso" aria-hidden="true">
      <span className="mini-riso-blob mr-pink" />
      <span className="mini-riso-blob mr-blue" />
      <span className="mini-riso-word mr-pink-word">叠印</span>
      <span className="mini-riso-word mr-blue-word">叠印</span>
    </div>
  )
}

export const miniPreviews = {
  deepspace: MiniDeepSpace,
  terminal: MiniTerminal,
  bento: MiniBento,
  swiss: MiniSwiss,
  story: MiniStory,
  brutalism: MiniBrutalism,
  memphis: MiniMemphis,
  bauhaus: MiniBauhaus,
  pop: MiniPop,
  riso: MiniRiso,
} as const
