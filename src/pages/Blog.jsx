import React from 'react'
import Section from '../components/Section.jsx'
import posts from '../data/posts.js'

export default function Blog() {
  return (
    <Section title="Apiary Journal" subtitle="Seasonal notes and tips from the yard.">
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <article key={p.slug} className="card p-6">
            <h3 className="font-bold text-xl">{p.title}</h3>
            <p className="text-xs text-stone-500 mt-1">{new Date(p.date).toLocaleDateString()}</p>
            <p className="mt-3 text-stone-700">{p.excerpt}</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-amber-700">Read more</summary>
              <p className="mt-2 text-stone-700 whitespace-pre-line">{p.body}</p>
            </details>
          </article>
        ))}
      </div>
    </Section>
  )
}
