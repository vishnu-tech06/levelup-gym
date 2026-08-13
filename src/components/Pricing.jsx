import { useReveal } from '../hooks/useReveal.js'

const plans = [
  {
    plan: 'Monthly', price: '1,999', per: 'Billed every month', featured: false,
    features: ['Full gym floor access', 'Morning & evening batch', 'Locker access', 'Free fitness assessment'],
  },
  {
    plan: 'Quarterly', price: '4,999', per: 'Billed every 3 months', featured: true,
    features: ['Everything in Monthly', '1 free personal training session', 'Diet guidance session', 'Priority class booking'],
  },
  {
    plan: 'Annual', price: '14,999', per: 'Billed once a year', featured: false,
    features: ['Everything in Quarterly', 'Monthly progress check-ins', '2 guest passes / month', 'Free gym merchandise'],
  },
]

function PriceCard({ p, delay }) {
  const ref = useReveal(delay)
  return (
    <div className={`price-card ${p.featured ? 'featured' : ''}`} ref={ref}>
      {p.featured && <div className="price-tag">Most Popular</div>}
      <div className="price-plan">{p.plan}</div>
      <div className="price-amount">₹{p.price}</div>
      <div className="price-per">{p.per}</div>
      <ul className="price-features">
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <a href="#contact" className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'}`}>Get Started</a>
    </div>
  )
}

export default function Pricing() {
  return (
    <section className="pricing" id="plans">
      <div className="wrap">
        <div className="eyebrow">Membership</div>
        <h2 className="section-title">Simple <span className="accent">Pricing.</span></h2>
        <p className="section-sub">No hidden fees. Choose the plan that matches your commitment and start your free trial today.</p>
        <div className="price-grid">
          {plans.map((p, i) => <PriceCard p={p} key={p.plan} delay={i * 0.1} />)}
        </div>
        <p className="discount-note">★ Special Discount for Annual Plans — ask our team for current offers.</p>
      </div>
    </section>
  )
}
