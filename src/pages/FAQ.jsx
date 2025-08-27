import React from 'react'
import Section from '../components/Section.jsx'
import faqs from '../data/faqs.js'

export default function FAQ() {
  return (
    <Section title="Frequently Asked Questions">
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <details key={i} className="card p-5">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="mt-2 text-stone-700">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
