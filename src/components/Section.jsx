import React from 'react'

export default function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container-xl">
        {title && <h2 className="section-title">{title}</h2>}
        {subtitle && <p className="mt-2 text-stone-600">{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}
