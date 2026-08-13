import { useReveal } from '../hooks/useReveal.js'

const testimonials = [
  { quote: "I've tried other gyms in town before, but the personal attention here is different. My trainer actually tracks my progress every week.", duration: '3 months at Live Up' },
  { quote: 'The AC workout floor makes a huge difference in summer. I can actually push through a full session without burning out halfway.', duration: '6 months at Live Up' },
  { quote: 'Started with the free trial not expecting much, ended up joining the annual plan the same week. Best decision this year.', duration: '1 year at Live Up' },
]

function TestCard({ t, delay }) {
  const ref = useReveal(delay)
  return (
    <div className="test-card" ref={ref}>
      <div className="test-quote-mark">"</div>
      <p className="quote">{t.quote}</p>
      <div className="stars">★★★★★</div>
      <div className="test-person">
        <div className="photo-slot circle"><div className="slot-label">Photo</div></div>
        <div><b>Member Name</b><span>{t.duration}</span></div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="wrap">
        <div className="eyebrow">Success Stories</div>
        <h2 className="section-title">Real <span className="accent">Members.</span></h2>
        <p className="section-sub">Replace these placeholder reviews with real feedback and transformation photos from your members.</p>
        <div className="test-grid">
          {testimonials.map((t, i) => <TestCard t={t} key={t.duration} delay={i * 0.1} />)}
        </div>
      </div>
    </section>
  )
}
