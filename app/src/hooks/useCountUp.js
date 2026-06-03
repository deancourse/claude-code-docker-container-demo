import { useEffect, useState } from 'react'

/**
 * 數字滾動：start 觸發後，在 duration 內以 easeOutExpo 漸進到 end。
 */
export function useCountUp(end, start, duration = 1600) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    let raf = 0
    let startTime = null
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

    const tick = (now) => {
      if (startTime === null) startTime = now
      const progress = Math.min((now - startTime) / duration, 1)
      setValue(end * easeOutExpo(progress))
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setValue(end)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, start, duration])

  return value
}
