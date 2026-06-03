import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

const STATS = [
  { end: 60, suffix: 'fps', label: '絲滑動畫', decimals: 0 },
  { end: 100, suffix: '%', label: '純 CSS 繪製', decimals: 0 },
  { end: 12, suffix: '+', label: '互動效果', decimals: 0 },
  { end: 0, suffix: 'kb', label: '裝飾用圖片', decimals: 0 },
]

function Stat({ stat, start }) {
  const value = useCountUp(stat.end, start)
  return (
    <div className="stat">
      <span className="stat__num grad-text">
        {value.toFixed(stat.decimals)}
        <em className="stat__suffix">{stat.suffix}</em>
      </span>
      <span className="stat__label">{stat.label}</span>
    </div>
  )
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  return (
    <section className="section stats" id="stats" ref={ref}>
      <div className="stats__panel">
        {STATS.map((s) => (
          <Stat key={s.label} stat={s} start={inView} />
        ))}
      </div>
    </section>
  )
}
