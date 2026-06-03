import { useEffect, useRef } from 'react'

/**
 * 3D 傾斜 + 光斑追蹤：滑鼠在卡片上移動時產生立體傾斜，
 * 並透過 CSS 變數 --mx / --my 驅動玻璃光斑位置。
 */
export function useTilt(max = 12) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.('(pointer: coarse)').matches) return

    let frame = 0
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rotateY = (px - 0.5) * 2 * max
      const rotateX = (0.5 - py) * 2 * max
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`)
        el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`)
        el.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(2)}%`)
      })
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.style.setProperty('--mx', '50%')
      el.style.setProperty('--my', '50%')
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', reset)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', reset)
      cancelAnimationFrame(frame)
    }
  }, [max])

  return ref
}
