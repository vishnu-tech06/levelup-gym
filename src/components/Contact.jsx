import { useReveal } from '../hooks/useReveal.js'

export default function Contact() {
  const cardRef = useReveal(0)

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="eyebrow">Visit Us</div>
        <h2 className="section-title">Start Your <span className="accent">Free Trial.</span></h2>
        <p className="section-sub">Walk in, call, or message us on WhatsApp — we'll set up your first session.</p>

        <div className="contact-grid">
          <div className="contact-card" ref={cardRef}>
            <div className="contact-row">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4>Address</h4>
                <p>Level Up The Gym, Rajapalayam Road, Sankarankovil, Tamil Nadu</p>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <div>
                <h4>Timings</h4>
                <p>Morning Batch: 6:00 AM – 10:00 AM<br />Evening Batch: 4:00 PM – 10:00 PM</p>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 99527 71103</p>
              </div>
            </div>
            <div className="contact-ctas">
              <a href="tel:+919952771103" className="btn btn-primary">Call Now</a>
              <a
                href="https://wa.me/919952771103?text=Hi%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20at%20Live%20Up%20The%20Gym"
                className="btn btn-outline" target="_blank" rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <iframe
            className="map-embed"
            src="https://maps.google.com/maps?q=Rajapalayam%20Road%2C%20Sankarankovil%2C%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Live Up The Gym location on Google Maps"
          />
        </div>
      </div>
    </section>
  )
}
