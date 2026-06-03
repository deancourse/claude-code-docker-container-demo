import Reveal from './Reveal'

const WORKS = [
  { name: '星雲協奏', cat: '互動裝置', span: 'wide', hue: 'linear-gradient(135deg,#7c5cff 0%,#27e0c4 100%)' },
  { name: '霓虹折射', cat: '品牌視覺', span: 'tall', hue: 'linear-gradient(160deg,#ff5d9e 0%,#ffd76e 100%)' },
  { name: '深海低語', cat: 'Web 體驗', span: '', hue: 'linear-gradient(135deg,#5cc8ff 0%,#7c5cff 100%)' },
  { name: '晨曦粒子', cat: '生成藝術', span: '', hue: 'linear-gradient(135deg,#ffd76e 0%,#ff5d9e 100%)' },
  { name: '極地流光', cat: '動態識別', span: 'wide', hue: 'linear-gradient(135deg,#27e0c4 0%,#5cc8ff 100%)' },
]

export default function Showcase() {
  return (
    <section className="section showcase" id="showcase">
      <Reveal className="section__head">
        <span className="section__kicker">精選作品</span>
        <h2 className="section__title">
          流動的光，<span className="grad-text">凝結成形</span>
        </h2>
        <p className="section__sub">將游標移入每一格，看色彩在玻璃下緩緩甦醒。</p>
      </Reveal>

      <div className="showcase__grid">
        {WORKS.map((w, i) => (
          <Reveal key={w.name} variant="scale" delay={i * 90} className={`work work--${w.span || 'normal'}`}>
            <article className="work__card" data-cursor="hover">
              <span className="work__bg" style={{ backgroundImage: w.hue }} />
              <span className="work__noise" />
              <div className="work__meta">
                <span className="work__cat">{w.cat}</span>
                <h3 className="work__name">{w.name}</h3>
              </div>
              <span className="work__arrow" aria-hidden="true">↗</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
