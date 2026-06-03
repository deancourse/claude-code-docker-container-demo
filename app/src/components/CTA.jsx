import { useMagnetic } from '../hooks/useMagnetic'
import Reveal from './Reveal'

export default function CTA() {
  const btnRef = useMagnetic(0.5)
  return (
    <section className="section cta" id="cta">
      <div className="cta__halo" aria-hidden="true" />
      <Reveal variant="scale" className="cta__card">
        <span className="cta__kicker">準備好了嗎？</span>
        <h2 className="cta__title">
          讓你的下一個作品，<br />
          <span className="grad-text">會發光。</span>
        </h2>
        <p className="cta__sub">把這份視覺語言帶進你的專案，從靜止到流動，只差一次點擊。</p>
        <a ref={btnRef} href="#hero" className="btn btn--primary btn--lg" data-cursor="hover">
          <span>開始創作</span>
          <span className="btn__sheen" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  )
}
