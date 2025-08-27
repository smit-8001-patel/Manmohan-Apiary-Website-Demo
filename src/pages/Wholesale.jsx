import React from 'react'
import Section from '../components/Section.jsx'

export default function Wholesale() {
  const tiers = [
    { name: 'Retail Starter', details: '24 jars (500g), mixed varieties', price: '$240', eta: 'Lead time: 3–5 days' },
    { name: 'Retail Pro', details: '96 jars (500g), custom labels', price: '$900', eta: 'Lead time: 7–10 days' },
    { name: 'Events & Favours', details: 'Mini jars (45–60g), custom tags', price: 'from $2.50/jar', eta: 'Lead time: 10–14 days' },
  ]
  return (
    <Section title="Wholesale & Events" subtitle="Bulk supply for retailers, weddings, and corporate gifts.">
      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((t,i) => (
          <div key={i} className="card p-6">
            <p className="font-bold text-lg">{t.name}</p>
            <p className="text-stone-600 mt-1">{t.details}</p>
            <p className="font-semibold mt-4">{t.price}</p>
            <p className="text-xs text-stone-500">{t.eta}</p>
            <a href="/contact" className="btn-primary mt-6 inline-block">Request Quote</a>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-stone-600">Looking for white‑label or custom blends? Contact us for options.</p>
    </Section>
  )
}
