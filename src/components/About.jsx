import { useReveal } from '../hooks/useReveal.js'
import { useCountUp } from '../hooks/useCountUp.js'

const usps = [
  { num: '01', title: 'Certified Trainers', text: 'Every coach on the floor is certified and trained to correct your form, not just count your reps.' },
  { num: '02', title: 'Personalized Plans', text: 'Your program is built around your goals — fat loss, strength, or performance — and adjusted as you progress.' },
  { num: '03', title: 'Spacious AC Floor', text: 'Train in comfort. Our fully air-conditioned workout area keeps every session cool and focused.' },
  { num: '04', title: 'Flexible Timings', text: 'Early riser or night owl — morning and evening batches are built to fit around your day.' },
]

function Stat({ target, suffix, label }) {
  const { ref, display } = useCountUp(target, suffix)
  return (
    <div>
      <div className="stat-num" ref={ref}>{display}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function About() {
  const photoRef = useReveal(0)
  const statsRef = useReveal(0.1)
  const uspRefs = usps.map((_, i) => useReveal(i * 0.08))

  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div>
          <div className="eyebrow">Why Choose Us</div>
          <h2 className="section-title">Built For<br />Real <span className="accent">Results.</span></h2>
          <p className="section-sub">
            Live Up isn't another crowded gym with old machines. It's a purpose-built
            training space designed around your goals, your schedule, and your progress.
          </p>
          <div className="photo-slot wide" ref={photoRef}>
            <div className="frame-corner fc-tl"></div>
            <div className="frame-corner fc-tr"></div>
            <div className="frame-corner fc-bl"></div>
            <div className="frame-corner fc-br"></div>
            <img src="/stock_img/workout flour.png" alt="Live Up The Gym workout floor" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="stats-strip" ref={statsRef}>
            <Stat target={500} suffix="+" label="Members Trained" />
            <Stat target={10} suffix="+" label="Certified Coaches" />
            <Stat target={7} suffix="" label="Days A Week" />
          </div>
        </div>
        <div className="usp-list">
          {usps.map((u, i) => (
            <div className="usp-item" key={u.num} ref={uspRefs[i]}>
              <span className="num">{u.num}</span>
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
