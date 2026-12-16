import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BackToHub } from '../../components/BackToHub'
import { TopProgress } from '../../components/TopProgress'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { chapters } from '../../data/chapters'
import type { Line } from './commands'
import { BOOT_LINES, completeInput, runCommand, text } from './commands'
import './terminal.css'

const PROMPT = 'chenxuan@usts'
const PROMPT_PATH = ':~$'

const QUICK_COMMANDS = ['help', 'whoami', 'ls', 'cat 04-AI教育.md', 'projects', 'skills']

export default function TerminalPage() {
  const reduced = usePrefersReducedMotion()

  const [bootCount, setBootCount] = useState(reduced ? BOOT_LINES.length : 0)
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyPos, setHistoryPos] = useState<number | null>(null)

  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  /* 开机序列：逐行挂载。系统开启「减少动效」时直接给全量。 */
  useEffect(() => {
    if (reduced) {
      setBootCount(BOOT_LINES.length)
      return
    }
    let shown = 0
    const timer = window.setInterval(() => {
      shown += 1
      setBootCount(shown)
      if (shown >= BOOT_LINES.length) window.clearInterval(timer)
    }, 240)
    return () => window.clearInterval(timer)
  }, [reduced])

  /* 新输出出现时滚到底部 */
  useEffect(() => {
    const el = outputRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [bootCount, lines])

  /* 挂载后自动聚焦，让键盘用户可以直接开始输入 */
  useEffect(() => {
    if (reduced) inputRef.current?.focus()
  }, [reduced])

  const submit = useCallback((raw: string) => {
    const value = raw.trim()
    if (!value) return

    const echo = text(`${PROMPT}${PROMPT_PATH} ${value}`, 'strong')
    const result = runCommand(value)

    if (result.clear) {
      setLines([])
    } else {
      setLines((prev) => [...prev, echo, ...(result.lines ?? []), text('')])
    }

    setHistory((prev) => [...prev, value])
    setHistoryPos(null)
    setInput('')
  }, [])

  const navigateHistory = (direction: -1 | 1) => {
    if (history.length === 0) return
    const current = historyPos === null ? history.length : historyPos
    const next = Math.min(history.length, Math.max(0, current + direction))
    setHistoryPos(next === history.length ? null : next)
    setInput(next === history.length ? '' : history[next])
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault()
      setLines([])
      return
    }

    switch (event.key) {
      case 'Enter':
        event.preventDefault()
        submit(input)
        break
      case 'Tab': {
        event.preventDefault()
        const completed = completeInput(input)
        if (completed) setInput(completed)
        break
      }
      case 'ArrowUp':
        event.preventDefault()
        navigateHistory(-1)
        break
      case 'ArrowDown':
        event.preventDefault()
        navigateHistory(1)
        break
      default:
        break
    }
  }

  return (
    <div className="term-root">
      <div className="term-scanlines" aria-hidden="true" />
      <TopProgress />

      <div className="term-window">
        <div className="term-titlebar">
          <span className="term-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="term-title">{PROMPT}: ~/chapters — zsh</span>
          <span className="term-titlebar-spacer" />
          <BackToHub className="term-back" />
        </div>

        <div className="term-body">
          <aside className="term-tree">
            <span className="term-tree-label">~/chapters</span>
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className="term-tree-item"
                onClick={() => submit(`cat ${chapter.slug}`)}
              >
                <span className="term-tree-index">{chapter.index}</span>
                <span>{chapter.slug}</span>
              </button>
            ))}
            <p className="term-tree-hint">
              点文件名即可展开全文。
              <br />
              也可以手打 cat &lt;文件名&gt;
            </p>
          </aside>

          <main id="main" className="term-main">
            <div
              ref={outputRef}
              className="term-output"
              role="log"
              aria-live="polite"
              aria-label="命令输出"
            >
              {BOOT_LINES.slice(0, bootCount).map((line, i) => (
                <div key={`boot-${i}`} className={`term-line term-line-${line.kind}`}>
                  {line.text}
                </div>
              ))}

              {lines.map((line, i) => (
                <div key={`out-${i}`} className={`term-line term-line-${line.kind}`}>
                  {line.text}
                </div>
              ))}
            </div>

            <div className="term-quick">
              {QUICK_COMMANDS.map((command) => (
                <button key={command} type="button" onClick={() => submit(command)}>
                  {command}
                </button>
              ))}
            </div>

            <div className="term-inputline" onClick={() => inputRef.current?.focus()}>
              <label className="sr-only" htmlFor="term-input">
                输入命令，回车执行
              </label>
              <span className="term-prompt" aria-hidden="true">
                {PROMPT}
                <span className="term-prompt-path">{PROMPT_PATH}</span>
              </span>
              <input
                ref={inputRef}
                id="term-input"
                className="term-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
              />
            </div>

            <p className="term-sr-hint">
              Tab 补全 · ↑↓ 翻历史 · Ctrl+L 清屏 —— 输入 help 查看全部命令
            </p>
          </main>
        </div>
      </div>
    </div>
  )
}
