import HeroCarousel from './HeroCarousel.jsx'
import RotatingText from './RotatingText.jsx'

const heroImages = [
  { src: '/stock_img/banner img.png', alt: 'Level Up The Gym workout floor' },
  { src: '/stock_img/workout flour.png', alt: 'Level Up The Gym training area' },
  { src: '/stock_img/weightloss.webp', alt: 'Weight training at Level Up The Gym' },
  { src: '/stock_img/Cardio image.png', alt: 'Cardio zone at Level Up The Gym' },
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="glow-orb glow-orb-a"></div>
      <div className="glow-orb glow-orb-b"></div>
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">Sankarankovil's Premium Fitness Center</div>
          <h1 className="hero-headline">
            LEVEL UP<br />
            YOUR <RotatingText words={['FITNESS', 'STRENGTH', 'ENERGY', 'POTENTIAL']} className="line2" /><br />
            <span className="line2">IN SANKARANKOVIL</span>
          </h1>
          <p className="hero-sub">
            Join the premier gym experience with certified trainers, modern equipment,
            and a fully air-conditioned workout floor built to push you further.
          </p>
          <div className="hero-ctas">
            <a href="#plans" className="btn btn-primary">Claim Your Free Trial</a>
            <a href="#services" className="btn btn-outline">Explore The Gym</a>
          </div>
          <div className="hero-meta">
            <div><b>6 AM – 10 PM</b>Open Daily</div>
            <div><b>AC Workout Floor</b>Fully Climate Controlled</div>
            <div><b>Certified Coaches</b>On Every Shift</div>
          </div>
        </div>
        <div className="photo-slot hero-photo">
          <div className="frame-corner fc-tl"></div>
          <div className="frame-corner fc-tr"></div>
          <div className="frame-corner fc-bl"></div>
          <div className="frame-corner fc-br"></div>
          <HeroCarousel images={heroImages} interval={4000} />
        </div>
      </div>
    </section>
  )
}
