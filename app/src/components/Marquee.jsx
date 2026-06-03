const ITEMS = [
  'Glassmorphism',
  'Gradient Mesh',
  'Kinetic Type',
  'Particle Systems',
  '3D Tilt',
  'Magnetic UI',
  'Scroll Reveal',
  'Noise Texture',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <section className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__star">✦</span>
          </span>
        ))}
      </div>
    </section>
  )
}
