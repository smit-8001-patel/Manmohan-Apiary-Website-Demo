import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import Services from './pages/Services.jsx'
import Process from './pages/Process.jsx'
import Gallery from './pages/Gallery.jsx'
import Blog from './pages/Blog.jsx'
import FAQ from './pages/FAQ.jsx'
import Contact from './pages/Contact.jsx'
import Wholesale from './pages/Wholesale.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout/>}>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/process" element={<Process/>} />
        <Route path="/gallery" element={<Gallery/>} />
        <Route path="/blog" element={<Blog/>} />
        <Route path="/faq" element={<FAQ/>} />
        <Route path="/wholesale" element={<Wholesale/>} />
        <Route path="/contact" element={<Contact/>} />
      </Route>
    </Routes>
  )
}
