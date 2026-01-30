import { useState } from 'react'
import './index.css'
import Hero from './components/Hero'
import Features from './components/Features'
import ServiceTeaser from './components/ServiceTeaser'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'

import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <header style={{ padding: 'var(--spacing-md) 0', borderBottom: '1px solid var(--secondary-dark)' }}>
        <div className="container flex justify-between items-center">
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
            SERENITY SPA
          </div>
          <nav>
            <ul className="flex" style={{ listStyle: 'none', gap: 'var(--spacing-md)' }}>
              <li><a href="#services-menu">Services</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><button style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-sm)' }}>Book Now</button></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
        <ServiceTeaser />
        <Services />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
