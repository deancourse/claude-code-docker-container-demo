import { useMagnetic } from '../hooks/useMagnetic'

const TITLE = '極光'
const TITLE2 = '在像素間流動'

export default function Hero() {
  const primaryRef = useMagnetic(0.45)
  const ghostRef = useMagnetic(0.35)

  return (
    <header className="hero" id="hero">
      <div className="hero__aurora" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__blob hero__blob--3" />
        <span className="hero__blob hero__blob--4" />
      </div>
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__pulse" /> 一場由 React 與純 CSS 編織的視覺旅程
        </p>

        <h1 className="hero__title">
          <span className="hero__line">
            {TITLE.split('').map((ch, i) => (
              <span key={i} className="hero__char" style={{ '--i': i }}>
                {ch}
              </span>
            ))}
            <em className="hero__title-gradient">AURORA</em>
          </span>
          <span className="hero__line hero__line--sub">
            {TITLE2.split('').map((ch, i) => (
              <span key={i} className="hero__char" style={{ '--i': i + TITLE.length }}>
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero__lead">
          漸層、噪點、玻璃與粒子在此交會。捲動、移動你的游標，
          讓每一道光線回應你的每一次呼吸。
        </p>

        <div className="hero__actions">
          <a ref={primaryRef} href="#showcase" className="btn btn--primary" data-cursor="hover">
            <span>探索作品</span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a ref={ghostRef} href="#features" className="btn btn--ghost" data-cursor="hover">
            設計理念
          </a>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span className="hero__scroll-track">
            <span className="hero__scroll-thumb" />
          </span>
          向下捲動
        </div>
      </div>
    </header>
  )
}
