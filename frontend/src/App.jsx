import React from 'react'
import './App.css'
import './animation.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MediaProvider } from './context/MediaContext'
import Home from './pages/Home'
import Admin from './pages/Admin'
import Biology from './pages/Biology'
import Borosilcate from './pages/Borosilcate'
import Chemistry from './pages/Chemistry'
import Contact from './pages/Contact'
import Export from './pages/Export'
import Footer from './components/Footer'
import Header from './components/Header'
import LaboratoryEquipments from './pages/Laboratory-instruments'
import AboutUs from './pages/About-us'
// import ProductCard from './components/ProductCard'
import { Analytics } from "@vercel/analytics/react"

function App() {

  return (
    <MediaProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/categories/biology" element={<Biology />} />
          <Route path="/categories/chemistry" element={<Chemistry />} />
          <Route path="/categories/laboratoryEquipments" element={<LaboratoryEquipments />} />
          <Route path="/categories/borosilcateGlassware" element={<Borosilcate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/export" element={<Export />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      <Analytics />
    </MediaProvider>
  )
}

export default App
