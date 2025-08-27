import React from 'react'
import Section from '../components/Section.jsx'

export default function Process() {
  const items = [
    { t: 'Forage & Bloom', d: 'We map local blooms to plan harvest windows and leave ample stores for the bees.' },
    { t: 'Gentle Harvest', d: 'Frames are lifted carefully; we avoid smoke where possible and stress‑free handling.' },
    { t: 'Cold Extraction', d: 'No heating. We preserve aroma, enzymes and pollen.' },
    { t: 'Batch Testing', d: 'We check moisture and flavour profile before jarring.' },
  ]
  return (
    <Section title="Our Gentle Harvest" subtitle="Bee‑first practices guide every step.">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <img className="rounded-3xl shadow-lg ring-1 ring-amber-200 w-full h-[420px] object-cover" src="https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?q=80&w=1600&auto=format&fit=crop" alt="Beekeeper"/>
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((f, i) => (
            <div key={i} className="p-4 card">
              <p className="font-semibold">{f.t}</p>
              <p className="text-sm text-stone-600">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
