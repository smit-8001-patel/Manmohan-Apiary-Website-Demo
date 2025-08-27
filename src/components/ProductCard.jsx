import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ p }) {
  return (
    <article className="group card overflow-hidden hover:shadow-lg transition">
      <div className="relative h-56 overflow-hidden">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-stone-900">{p.name}</h3>
        <p className="text-sm text-stone-600">{p.note}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold text-stone-900">${'{'}p.price{'}'}</span>
          <Link to="/contact" className="btn-ghost">Order Now</Link>
        </div>
      </div>
    </article>
  )
}
