import { useEffect, useRef } from 'react'

/**
 * 磁吸效果：游標靠近時，元素朝游標方向偏移，離開時彈回。
 * strength 越大、吸附範圍越廣。
 */
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.('(pointer: coarse)').matches) return

    let frame = 0
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - (rect.left + rect.width / 2)
      const y = e.clientY - (rect.top + rect.height / 2)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
      })
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      el.style.transform = 'translate(0px, 0px)'
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', reset)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', reset)
      cancelAnimationFrame(frame)
    }
  }, [strength])

  return ref
}
