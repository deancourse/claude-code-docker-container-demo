import { useEffect, useRef } from 'react'
import Cursor from './components/Cursor'
import ParticleField from './components/ParticleField'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Features from './components/Features'
import Showcase from './components/Showcase'
import Stats from './components/Stats'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  const spotlightRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    // 滑鼠跟隨的全域光暈
    let frame = 0
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100
        const y = (e.clientY / window.innerHeight) * 100
        spotlightRef.current?.style.setProperty('--sx', `${x}%`)
        spotlightRef.current?.style.setProperty('--sy', `${y}%`)
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  useEffect(() => {
    // 捲動進度條
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const h = document.documentElement
        const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1)
        progressRef.current?.style.setProperty('--p', String(scrolled))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="app">
      <div ref={spotlightRef} className="spotlight" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <Cursor />
      <ParticleField />

      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Showcase />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
