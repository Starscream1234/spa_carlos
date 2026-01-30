import { useState } from 'react'
import './index.css'
import Hero from './components/Hero'
import Features from './components/Features'
import ServiceTeaser from './components/ServiceTeaser'
import Services from './components/Services'

import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <header style={{ padding: 'var(--spacing-md) 0', borderBottom: '1px solid var(--secondary-dark)' }}>
        <div className="container flex justify-between items-center">
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
            EVE GROUP
          </div>
          <nav>
            <ul className="flex" style={{ listStyle: 'none', gap: 'var(--spacing-md)' }}>
              <li><a href="#essence">Our Essence</a></li>
              <li><a href="#aspirations">Aspirations</a></li>
              <li><a href="#brands">Our Brands</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><button style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-sm)' }}>Book Appointment</button></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
        <ServiceTeaser />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
