import React from 'react'
import { Outlet, NavLink, Link } from 'react-router-dom'
import site from '../config/site'

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-800 flex flex-col">
      {/* Top Bar */}
      <header className="w-full bg-amber-100 border-b border-amber-200">
        <div className="container-xl py-2 flex items-center justify-between text-xs sm:text-sm">
          <p className="font-medium">Pure • Unfiltered • Local — Since {site.founded}</p>
          <a href="/wholesale" className="underline decoration-amber-400 underline-offset-4 hover:text-amber-700">
            Wholesale & Events →
          </a>
        </div>
      </header>

      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-amber-200">
        <div className="container-xl h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center shadow">
              <span className="text-stone-900 font-black">MA</span>
            </div>
            <span className="font-bold tracking-tight text-stone-900">{site.name}</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {[
              { to: '/about', label: 'About' },
              { to: '/products', label: 'Products' },
              { to: '/services', label: 'Services' },
              { to: '/process', label: 'Process' },
              { to: '/gallery', label: 'Gallery' },
              { to: '/blog', label: 'Blog' },
              { to: '/faq', label: 'FAQ' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({isActive}) => `hover:text-amber-700 ${isActive ? 'text-amber-700 underline underline-offset-4 decoration-amber-400' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/wholesale" className="px-4 py-2 rounded-full bg-amber-500 text-white hover:bg-amber-600 shadow">Wholesale</Link>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-200 bg-white mt-10">
        <div className="container-xl py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center shadow">
                <span className="text-stone-900 font-black">MA</span>
              </div>
              <span className="font-bold">{site.name}</span>
            </div>
            <p className="mt-3 text-sm text-stone-600 max-w-xs">
              {site.tagline}
            </p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Visit</p>
            <p className="text-stone-600 mt-2">{site.address.street}</p>
            <p className="text-stone-600">{site.address.city}, {site.address.region} {site.address.postal}</p>
            <p className="text-stone-600">Open: {site.hours}</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Contact</p>
            <p className="text-stone-600 mt-2">
              <a href={`tel:${site.phone}`}>{site.phone_display}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="font-semibold mt-4">Follow</p>
            <div className="mt-2 flex gap-3">
              <a className="underline decoration-amber-400 underline-offset-4 hover:text-amber-700" href={site.social.instagram}>Instagram</a>
              <a className="underline decoration-amber-400 underline-offset-4 hover:text-amber-700" href={site.social.facebook}>Facebook</a>
              <a className="underline decoration-amber-400 underline-offset-4 hover:text-amber-700" href={site.social.whatsapp}>WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="py-4 border-t border-amber-200 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
