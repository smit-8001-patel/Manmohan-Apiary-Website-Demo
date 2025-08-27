import React from 'react'
import Section from '../components/Section.jsx'
import ProductCard from '../components/ProductCard.jsx'
import products from '../data/products.js'
import testimonials from '../data/testimonials.js'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-100 via-amber-50 to-white" />
          <img
            src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=1600&auto=format&fit=crop"
            alt="Honeycomb texture"
            className="w-full h-full object-cover mix-blend-overlay opacity-40"
            loading="lazy"
          />
        </div>
        <div className="container-xl py-20 sm:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-stone-900">
              Pure Honey, Straight from<br className="hidden sm:block" /> Our Family Hives
            </h1>
            <p className="mt-5 text-lg text-stone-700 max-w-prose">
              Small-batch, unfiltered honey harvested with care. Taste the terroir of our local wildflowers and orchards—bottled at peak freshness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/products" className="btn-primary">Shop Bestsellers</a>
              <a href="/about" className="btn-ghost">Learn About Our Bees</a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-stone-600">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-amber-100" src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop" alt="Customer" />
                <img className="w-8 h-8 rounded-full border-2 border-amber-100" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" alt="Customer" />
                <img className="w-8 h-8 rounded-full border-2 border-amber-100" src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=200&auto=format&fit=crop" alt="Customer" />
              </div>
              <span>Trusted by 1,500+ local families</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl shadow-2xl ring-1 ring-amber-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop" alt="Jar of raw honey" className="w-full h-[420px] object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur rounded-2xl p-5 shadow-lg ring-1 ring-amber-200">
              <p className="text-sm font-semibold text-stone-900">Raw Wildflower Honey</p>
              <p className="text-sm text-stone-600">Harvest 2025 • Unfiltered</p>
            </div>
          </div>
        </div>
      </section>

      <Section title="Bestsellers" subtitle="Our most-loved jars and hive-made goodies.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0,3).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </Section>

      <Section title="Why Choose Us" subtitle="Ethical beekeeping, small-batch quality, and free local delivery.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🐝', title: 'Ethical Beekeeping' },
            { icon: '🌼', title: 'Floral Terroir' },
            { icon: '🥇', title: 'Small-Batch Quality' },
            { icon: '🚚', title: 'Free Local Delivery' },
          ].map((b, i) => (
            <div key={i} className="badge">
              <span className="text-2xl" aria-hidden>{b.icon}</span>
              <span className="font-semibold">{b.title}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="testimonials" title="Loved by the Community">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="p-6 card">
              <blockquote className="text-stone-700">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-stone-900">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </div>
  )
}
