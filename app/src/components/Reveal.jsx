import { useInView } from '../hooks/useInView'

/**
 * 捲動進場包裝：進入視窗時加上 is-visible，套用 CSS 過場。
 * variant 可選 up / left / right / scale；delay 為毫秒級錯位。
 */
export default function Reveal({ children, variant = 'up', delay = 0, as: Tag = 'div', className = '' }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
