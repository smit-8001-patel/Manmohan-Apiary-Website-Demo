import React from 'react'
import Section from '../components/Section.jsx'

export default function About() {
  return (
    <div>
      <Section title="Our Story" subtitle="Family-run apiary focused on bee-first practices.">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <img className="rounded-3xl shadow-lg ring-1 ring-amber-200 w-full h-[420px] object-cover" src="https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?q=80&w=1600&auto=format&fit=crop" alt="Beekeeper"/>
          <div className="prose max-w-none">
            <p>
              Manmohan Apiary began with a simple promise: put the bees and biodiversity first. Over the years, we've grown from a handful of hives to a thriving apiary supplying homes, retailers, and special events.
            </p>
            <p>
              We keep our process gentle—cold extraction, minimal handling, and single-origin small batches you can trace back to the field.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Meet the Team">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Manmohan', role: 'Head Beekeeper', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop' },
            { name: 'Bhoomi Patel', role: 'Community & Events', img: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1600&auto=format&fit=crop' },
            { name: 'Jimmy Patel', role: 'Fulfillment & Logistics', img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1600&auto=format&fit=crop' },
          ].map((m, i) => (
            <div key={i} className="card overflow-hidden">
              <img src={m.img} alt={m.name} className="w-full h-56 object-cover"/>
              <div className="p-5">
                <p className="font-bold">{m.name}</p>
                <p className="text-sm text-stone-600">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
