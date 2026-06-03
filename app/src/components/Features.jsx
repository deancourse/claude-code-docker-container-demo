import { useTilt } from '../hooks/useTilt'
import Reveal from './Reveal'

const FEATURES = [
  {
    icon: '✦',
    title: '流動的漸層',
    desc: '多層 conic 與 radial 漸層即時混色，背景如極光般永不靜止地呼吸與翻湧。',
    tag: 'Gradient',
    glow: 'linear-gradient(135deg,#7c5cff,#27e0c4)',
  },
  {
    icon: '◈',
    title: '立體玻璃',
    desc: '半透明玻璃材質搭配游標追蹤的光斑與 3D 傾斜，指尖所至，光影隨行。',
    tag: 'Glass · 3D',
    glow: 'linear-gradient(135deg,#ff5d9e,#ffd76e)',
  },
  {
    icon: '✧',
    title: '生命的動畫',
    desc: '粒子、磁吸、捲動進場與動態文字，每個細節都在等待與你互動的瞬間。',
    tag: 'Motion',
    glow: 'linear-gradient(135deg,#5cc8ff,#7c5cff)',
  },
]

function TiltCard({ feature, delay }) {
  const ref = useTilt(14)
  return (
    <Reveal variant="up" delay={delay}>
      <article ref={ref} className="feature" data-cursor="hover">
        <div className="feature__glow" style={{ background: feature.glow }} />
        <div className="feature__content">
          <span className="feature__icon" style={{ backgroundImage: feature.glow }}>
            {feature.icon}
          </span>
          <span className="feature__tag">{feature.tag}</span>
          <h3 className="feature__title">{feature.title}</h3>
          <p className="feature__desc">{feature.desc}</p>
          <span className="feature__shine" />
        </div>
      </article>
    </Reveal>
  )
}

export default function Features() {
  return (
    <section className="section features" id="features">
      <Reveal className="section__head">
        <span className="section__kicker">設計理念</span>
        <h2 className="section__title">
          每一個細節，<span className="grad-text">都是一場演出</span>
        </h2>
        <p className="section__sub">
          我們把純 CSS 的極限化為可觸碰的體驗 —— 不依賴沉重的圖片，只用光、色與動勢說故事。
        </p>
      </Reveal>

      <div className="features__grid">
        {FEATURES.map((f, i) => (
          <TiltCard key={f.title} feature={f} delay={i * 120} />
        ))}
      </div>
    </section>
  )
}
