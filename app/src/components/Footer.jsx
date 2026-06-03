export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <span className="footer__logo">AURORA</span>
        <p className="footer__tag">在像素間流動的極光</p>
      </div>
      <div className="footer__line" aria-hidden="true" />
      <div className="footer__bottom">
        <span>© 2026 AURORA Studio</span>
        <span className="footer__credit">
          以 <span className="grad-text">React</span> + 純 CSS 手工打磨
        </span>
      </div>
    </footer>
  )
}
