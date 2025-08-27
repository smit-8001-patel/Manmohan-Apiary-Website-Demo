import React from 'react'
import Section from '../components/Section.jsx'

export default function Gallery() {
  const imgs = [
    'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1470246973918-02961772b5cd?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1600&auto=format&fit=crop'
  ]
  return (
    <Section title="Gallery" subtitle="Moments from our hives and harvests.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {imgs.map((src, i) => (
          <img key={i} src={src} alt={`gallery-${i}`} className="rounded-2xl w-full h-64 object-cover border border-amber-200" loading="lazy"/>
        ))}
      </div>
    </Section>
  )
}
