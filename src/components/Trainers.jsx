import { useReveal } from '../hooks/useReveal.js'

const trainers = [
  { num: 1, role: 'Strength & Conditioning' },
  { num: 2, role: 'Personal Training' },
  { num: 3, role: 'Yoga & Group Classes' },
  { num: 4, role: 'Cardio & Weight Loss' },
]

function TrainerCard({ t, delay }) {
  const ref = useReveal(delay)
  return (
    <div className="trainer-card" ref={ref}>
      <div className="photo-slot circle">
        <div className="slot-label"><b>Trainer {t.num}</b>Name &amp; photo</div>
      </div>
      <h4>Trainer Name</h4>
      <div className="role">{t.role}</div>
    </div>
  )
}

export default function Trainers() {
  return (
    <section className="trainers" id="trainers">
      <div className="wrap">
        <div className="eyebrow">Meet The Team</div>
        <h2 className="section-title">Our <span className="accent">Trainers</span></h2>
        <p className="section-sub">Certified, experienced, and invested in your progress from day one.</p>
        <div className="trainer-grid">
          {trainers.map((t, i) => <TrainerCard t={t} key={t.num} delay={(i % 4) * 0.08} />)}
        </div>
      </div>
    </section>
  )
}
