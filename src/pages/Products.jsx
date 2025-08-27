import React from 'react'
import Section from '../components/Section.jsx'
import ProductCard from '../components/ProductCard.jsx'
import products from '../data/products.js'

export default function Products() {
  return (
    <Section title="Products" subtitle="Raw honey, comb, beeswax, and more.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      <p className="mt-6 text-sm text-stone-600">Looking for bulk or custom labels? Visit our <a className="underline" href="/wholesale">Wholesale</a> page.</p>
    </Section>
  )
}
