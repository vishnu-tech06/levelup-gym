import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import AutoScrollBanner from './components/AutoScrollBanner.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Pricing from './components/Pricing.jsx'
import Trainers from './components/Trainers.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import { Footer, StickyCTA, WhatsAppFloat } from './components/Footer.jsx'

const tickerSets = [
  ['★ CERTIFIED TRAINERS', '★ AC WORKOUT FLOOR', '★ MODERN EQUIPMENT', '★ FLEXIBLE TIMINGS', '★ FREE TRIAL AVAILABLE'],
  ['★ RAJAPALAYAM ROAD, SANKARANKOVIL', '★ MORNING & EVENING BATCHES', '★ PERSONAL TRAINING AVAILABLE', '★ GROUP CLASSES: YOGA & ZUMBA'],
  ['★ 500+ MEMBERS TRAINED', '★ 10+ CERTIFIED COACHES', '★ OPEN 7 DAYS A WEEK', '★ CLAIM YOUR FREE TRIAL TODAY'],
]

// Second auto-scroll banner: a horizontally scrolling strip of gym photos
const photoTickerImages = [
  { src: '/stock_img/banner img.png', alt: 'Gym floor' },
  { src: '/stock_img/workout flour.png', alt: 'Workout floor' },
  { src: '/stock_img/weightloss.webp', alt: 'Weight training' },
  { src: '/stock_img/Cardio image.png', alt: 'Cardio zone' },
  { src: '/stock_img/personal trainer.png', alt: 'Personal training' },
  { src: '/stock_img/group classses.png', alt: 'Group classes' },
]

function PhotoTicker() {
  const doubled = [...photoTickerImages, ...photoTickerImages]
  return (
    <div className="photo-ticker">
      <div className="photo-ticker-track">
        {doubled.map((img, i) => (
          <img key={i} src={img.src} alt={img.alt} />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <AutoScrollBanner sets={tickerSets} interval={5000} />
      <About />
      <div className="stripe-divider"></div>
      <Services />
      <PhotoTicker />
      <Pricing />
      <div className="stripe-divider"></div>
      <Trainers />
      <Testimonials />
      <div className="stripe-divider"></div>
      <Contact />
      <Footer />
      <StickyCTA />
      <WhatsAppFloat />
    </>
  )
}
