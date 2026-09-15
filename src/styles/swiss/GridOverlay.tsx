/**
 * 12 列网格叠层。按 G 键切换。
 * 与页面内容共用同一套 max-width / padding / gap 变量，所以是精确对齐的，不是装饰。
 */
export function GridOverlay({ visible }: { visible: boolean }) {
  return (
    <div className="swiss-overlay" data-visible={visible} aria-hidden="true">
      <div className="swiss-overlay-track">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  )
}
