import { useReveal } from '../hooks/useReveal.js'

const services = [
  {
    img: '/stock_img/weightloss.webp',
    alt: 'Weight Training',
    title: 'Weight Training',
    text: 'Free weights, racks, and machines for strength building at every level, beginner to advanced.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5L2 11l5 5M17.5 6.5L22 11l-5 5" />
        <path d="M2 11h1M21 11h1" />
        <rect x="6" y="9" width="12" height="4" rx="1" />
      </svg>
    ),
  },
  {
    img: '/stock_img/Cardio image.png',
    alt: 'Cardio',
    title: 'Cardio',
    text: 'Treadmills, cycles, and conditioning circuits to build endurance and burn fat efficiently.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    img: '/stock_img/personal trainer.png',
    alt: 'Personal Training',
    title: 'Personal Training',
    text: 'One-on-one coaching with a dedicated trainer focused entirely on your form and your goals.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="4" />
        <path d="M5.5 21a6.5 6.5 0 0113 0" />
      </svg>
    ),
  },
  {
    img: '/stock_img/group classses.png',
    alt: 'Group Classes',
    title: 'Group Classes',
    text: 'Yoga and Zumba sessions that bring energy, community, and variety to your weekly routine.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="3" />
        <circle cx="17" cy="7" r="3" />
        <path d="M2 21c0-3.3 3.1-6 7-6s7 2.7 7 6M14 15c3.9 0 7 2.7 7 6" />
      </svg>
    ),
  },
]

function ServiceCard({ s, delay }) {
  const ref = useReveal(delay)
  return (
    <div className="service-card" ref={ref}>
      <div className="photo-slot">
        <div className="frame-corner fc-tl"></div>
        <div className="frame-corner fc-tr"></div>
        <div className="frame-corner fc-bl"></div>
        <div className="frame-corner fc-br"></div>
        <img src={s.img} alt={s.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div className="service-body">
        <div className="service-icon">{s.icon}</div>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="eyebrow">What We Offer</div>
        <h2 className="section-title">Our <span className="accent">Services</span></h2>
        <p className="section-sub">Four ways to train, one goal — helping you level up. Pick a path or mix all four into your week.</p>
        <div className="service-grid">
          {services.map((s, i) => (
            <ServiceCard s={s} key={s.title} delay={(i % 2) * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
