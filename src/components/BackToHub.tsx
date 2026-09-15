import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

/** 返回风格索引。样式全部交给各风格自己的 CSS，保持设计语言纯粹。 */
export function BackToHub({ className }: { className?: string }) {
  return (
    <Link to="/" className={className}>
      <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.75} />
      <span>风格索引</span>
    </Link>
  )
}
