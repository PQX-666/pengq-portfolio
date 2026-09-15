import type { ReactNode } from 'react'
import { useId, useState } from 'react'

export interface SectionExpandProps {
  label: string
  expandedLabel?: string
  children: ReactNode
  className?: string
}

/**
 * 分层呈现的第二层。用 grid-template-rows 0fr → 1fr 做高度过渡，
 * 免去测量 scrollHeight，且关闭时通过 visibility 延迟切换让内容真正离开可达树。
 */
export function SectionExpand({
  label,
  expandedLabel = '收起全文',
  children,
  className,
}: SectionExpandProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className={`expand${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="expand-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{open ? expandedLabel : label}</span>
        <svg className="expand-chevron" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>

      <div id={panelId} className="expand-panel" data-open={open}>
        <div>
          <div className="expand-body">{children}</div>
        </div>
      </div>
    </div>
  )
}
