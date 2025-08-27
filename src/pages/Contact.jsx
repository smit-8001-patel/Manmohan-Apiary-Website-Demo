import React from 'react'
import Section from '../components/Section.jsx'
import site from '../config/site'

export default function Contact() {
  return (
    <Section title="Say Hello 👋" subtitle="Bulk orders, wedding favours, store shelves—drop us a line.">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="card p-6 sm:p-8">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">First name</label>
                <input className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Preet" />
              </div>
              <div>
                <label className="block text-sm font-medium">Last name</label>
                <input className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Soni" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium">Email</label>
                <input type="email" className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="you@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium">Message</label>
                <textarea className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Tell us what you need…" />
              </div>
            </div>
            <button type="submit" className="mt-6 w-full rounded-xl bg-amber-500 text-white font-semibold py-3 hover:bg-amber-600">Send Message</button>
            <p className="mt-3 text-xs text-stone-500">This demo form does not send. Hook up EmailJS, Formspree, or a backend to receive submissions.</p>
          </form>
        </div>
        <div>
          <div className="card p-6">
            <p className="text-sm text-stone-600">Call</p>
            <p className="font-semibold text-stone-900"><a href={`tel:${site.phone}`}>{site.phone_display}</a></p>
            <p className="text-sm text-stone-600 mt-4">Email</p>
            <p className="font-semibold text-stone-900"><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="text-sm text-stone-600 mt-4">Visit</p>
            <p className="font-semibold text-stone-900">{site.address.street}, {site.address.city}</p>
            <p className="text-sm text-stone-600">Open: {site.hours}</p>
          </div>
          <iframe title="map" className="mt-6 w-full h-64 rounded-3xl border border-amber-200" src="https://maps.google.com/maps?q=Dungri%2C%20Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
        </div>
      </div>
    </Section>
  )
}
