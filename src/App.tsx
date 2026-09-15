import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { StyleHub } from './components/StyleHub'
import { useScrollProgress } from './hooks/useScrollProgress'

/* 每种风格各自懒加载：three.js 只在进入 /deepspace 时才下载 */
const DeepSpacePage = lazy(() => import('./styles/deepspace/DeepSpacePage'))
const TerminalPage = lazy(() => import('./styles/terminal/TerminalPage'))
const BentoPage = lazy(() => import('./styles/bento/BentoPage'))
const SwissPage = lazy(() => import('./styles/swiss/SwissPage'))
const StoryPage = lazy(() => import('./styles/story/StoryPage'))
const BrutalismPage = lazy(() => import('./styles/brutalism/BrutalismPage'))
const MemphisPage = lazy(() => import('./styles/memphis/MemphisPage'))
const BauhausPage = lazy(() => import('./styles/bauhaus/BauhausPage'))
const PopPage = lazy(() => import('./styles/pop/PopPage'))
const RisoPage = lazy(() => import('./styles/riso/RisoPage'))

/** 切换风格时回到顶部。必须用 instant —— 全局开了 scroll-behavior: smooth。 */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div className="grid min-h-dvh place-items-center text-sm tracking-[0.3em] text-white/56">
      LOADING
    </div>
  )
}

export default function App() {
  useScrollProgress()

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<StyleHub />} />
          <Route path="/deepspace" element={<DeepSpacePage />} />
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="/bento" element={<BentoPage />} />
          <Route path="/swiss" element={<SwissPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/brutalism" element={<BrutalismPage />} />
          <Route path="/memphis" element={<MemphisPage />} />
          <Route path="/bauhaus" element={<BauhausPage />} />
          <Route path="/pop" element={<PopPage />} />
          <Route path="/riso" element={<RisoPage />} />
          <Route path="*" element={<StyleHub />} />
        </Routes>
      </Suspense>
    </>
  )
}
