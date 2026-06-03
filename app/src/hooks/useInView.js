import { useEffect, useRef, useState } from 'react'

/**
 * Reveal-on-scroll：元素進入視窗時回傳 inView=true（只觸發一次）。
 */
export function useInView(options = { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef(null)
  // 不支援 IntersectionObserver 的環境直接視為可見（避免在 effect 內同步 setState）
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(entry.target)
        }
      })
    }, options)

    observer.observe(el)
    return () => observer.disconnect()
  }, [options])

  return [ref, inView]
}
