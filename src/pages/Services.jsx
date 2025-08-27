import React from 'react'
import Section from '../components/Section.jsx'

export default function Services() {
  const services = [
    { t: 'Pollination Services', d: 'Seasonal hive rentals for orchards and farms to boost yields.' },
    { t: 'Workshops & Tours', d: 'Educational visits for schools and families (seasonal).' },
    { t: 'Custom Gifts', d: 'Wedding favours, corporate hampers, and custom‑labeled jars.' },
  ]
  return (
    <Section title="Services" subtitle="Supporting our community with bees and knowledge.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((f, i) => (
          <div key={i} className="p-5 card">
            <p className="font-semibold">{f.t}</p>
            <p className="text-sm text-stone-600 mt-1">{f.d}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
