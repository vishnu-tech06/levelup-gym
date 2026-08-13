export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <div className="footer-logo">LEVEL<span>UP</span> THE GYM</div>
        </div>
        <ul className="footer-links">
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#plans">Plans</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div className="wrap footer-copy">© {new Date().getFullYear()} Live Up The Gym, Sankarankovil. All rights reserved.</div>
    </footer>
  )
}

export function StickyCTA() {
  return (
    <div className="sticky-cta">
      <a href="tel:+919952771103" className="btn btn-outline">Call Now</a>
      <a href="#plans" className="btn btn-primary">Free Trial</a>
    </div>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/919952771103?text=Hi%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20at%20Live%20Up%20The%20Gym"
      target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.53.777 4.876 2.104 6.822L4 29l7.353-2.062A11.93 11.93 0 0016 27c6.628 0 12-5.373 12-12S22.629 3 16.001 3zm6.964 17.2c-.298.837-1.48 1.535-2.42 1.735-.643.137-1.482.246-4.31-.926-3.617-1.499-5.947-5.166-6.13-5.406-.176-.24-1.469-1.955-1.469-3.73 0-1.775.93-2.646 1.26-3.008.298-.324.65-.406.867-.406.217 0 .434.002.623.011.2.01.469-.076.734.56.298.72.987 2.48 1.073 2.66.086.18.144.39.029.629-.115.24-.172.39-.344.6-.172.21-.362.469-.517.63-.172.18-.352.375-.152.735.2.36.888 1.464 1.906 2.372 1.31 1.166 2.415 1.527 2.775 1.7.36.171.57.144.78-.086.21-.229.899-1.049 1.14-1.409.24-.36.48-.3.81-.18.33.12 2.1.99 2.46 1.17.36.18.6.27.688.42.086.15.086.87-.212 1.71z" />
      </svg>
    </a>
  )
}
