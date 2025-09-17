import React from 'react'
import Navbar from './component/navbar/Navbar'
import Hero from './component/hero/Hero'
import Footer from './component/footer/Footer'
import { Route, Routes, Navigate } from 'react-router-dom'
import About from './component/about/About'
import ContactMe from './component/contactMe/ContactMe'
import Portfolio from './component/portfolio/Portfolio'

export default function App() {
  return (
    <>
    <Navbar />
    <Hero />
    
     <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactMe />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

    
    </>
  )
}
