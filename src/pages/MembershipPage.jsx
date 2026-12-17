import { useEffect, useState } from 'react'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { get, post } from '../lib/api'
import { useAuthStore } from '../store/auth'

export default function MembershipPage() {
  const [plans, setPlans] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')
  const token = useAuthStore((state) => state.token)
  useEffect(() => { get('/plans').then(({ plans }) => setPlans(plans)).catch((err) => setError(err.message)) }, [])

  async function checkout(plan) {
    if (!token) return window.location.assign('/register')
    setBusy(plan.id); setError('')
    try {
      const result = await post('/billing/checkout', { planId: plan.id })
      window.location.assign(result.url)
    } catch (err) { setError(err.message) } finally { setBusy('') }
  }

  return (
    <section className="app-page">
      <div className="page-heading centered-heading"><div><span className="page-eyebrow">CHOOSE YOUR LOADOUT</span><h1>Play your <em>way.</em></h1><p>Explore membership options. Streaming and paid entitlements activate when billing and GPU services are connected.</p></div></div>
      {error && <div className="state-panel error-panel">{error}</div>}
      <div className="plans-grid">{plans.map((plan) => <article className={plan.highlighted ? 'plan-card highlighted' : 'plan-card'} key={plan.id}><div className="plan-top">{plan.highlighted && <span className="popular-tag">MOST POPULAR</span>}<span className="plan-symbol"><Sparkles size={18}/></span><h2>{plan.name}</h2><p>{plan.description}</p></div><div className="plan-price"><strong>{plan.priceMonthly === 0 ? 'Free' : `₹${plan.priceMonthly.toLocaleString('en-IN')}`}</strong>{plan.priceMonthly > 0 && <span>/ month</span>}</div><div className="plan-features">{plan.features.map((feature) => <span key={feature}><Check size={15}/>{feature}</span>)}</div><button className={plan.highlighted ? 'app-primary full-width' : 'app-secondary full-width'} disabled={busy === plan.id} onClick={() => checkout(plan)}>{busy === plan.id ? 'Opening checkout...' : plan.priceMonthly === 0 ? 'Create free account' : 'Choose plan'}<ArrowRight size={15}/></button></article>)}</div>
      <p className="fine-print">*Streaming quality and queue benefits are target plan features, not live guarantees. Stripe checkout requires configured API keys and Price IDs.</p>
    </section>
  )
}
