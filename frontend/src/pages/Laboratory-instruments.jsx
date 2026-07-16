import React, { useEffect, useState } from 'react'
import '../style/Laboratory-instruments.css'
import Reveal from '../components/Reveal'

import { API_BASE, UPLOADS_BASE } from '../config'
const CATEGORY_SLUG = 'lab-equipments' // must match the slug generated for this category (slugify of the category name)
const PAGE_SIZE = 12

function LaboratoryEquipments() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/products?category=${CATEGORY_SLUG}`)
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [])

  const [page, setPage] = useState(1)
  useEffect(() => { setPage(1) }, [products.length])
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pagedProducts = products.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  return (
    <div>
      <section className="her-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-heads mt-5">
                  Laboratory
                  <span> Equipment</span>
                </h1>
                <p className="para mt-4">
                  Reliable instruments for testing, measurement, and
                  processing — built for daily use in research labs, quality
                  control departments, and educational institutions.
                </p>
                <button className="botn">Request Catalogue</button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <Reveal animation="fade-in">
            <div className="text-center mb-5">
              <span className="lab-tag">WHY CHOOSE OUR RANGE</span>
              <h2 className="main-heads mt-3">Instruments You Can Rely On</h2>
            </div>
          </Reveal>

          <div className="row g-4">
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in">
                <div className="lab-feature-card">
                  <i className="fa-solid fa-gauge-high"></i>
                  <h5>Accurate Readings</h5>
                  <p className="para">Calibrated digital instruments for dependable results.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-200">
                <div className="lab-feature-card">
                  <i className="fa-solid fa-plug"></i>
                  <h5>Easy Operation</h5>
                  <p className="para">Digital displays and intuitive controls for daily use.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-400">
                <div className="lab-feature-card">
                  <i className="fa-solid fa-screwdriver-wrench"></i>
                  <h5>After-Sales Support</h5>
                  <p className="para">Maintenance and spare parts support for all instruments.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-600">
                <div className="lab-feature-card">
                  <i className="fa-solid fa-truck-fast"></i>
                  <h5>Reliable Supply</h5>
                  <p className="para">Consistent stock for institutions and repeat orders.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <Reveal animation="fade-in">
            <div className="text-center mb-5">
              <span className="lab-tag">OUR PRODUCTS</span>
              <h2 className="main-heads mt-3">Laboratory Equipment Range</h2>
              <p className="para mt-2">A snapshot of what we manufacture and supply.</p>
            </div>
          </Reveal>

          <div className="row g-4">
            {loading && <p className="para">Loading products...</p>}

            {!loading && products.length === 0 && (
              <p className="para">No products in this category yet.</p>
            )}

            {pagedProducts.map((p, i) => (
              <div className="col-xxl-3 col-md-6" key={p.id}>
                <Reveal animation="zoom-in" delay={i % 3 === 1 ? 'delay-200' : i % 3 === 2 ? 'delay-400' : ''}>
                  <div className="lab-product-card">
                    {/* Real product image from backend uploads, falls back to a placeholder if none was set */}
                    <img
                      src={
                        p.images && p.images.length > 0
                          ? `${UPLOADS_BASE}${p.images[0]}`
                          : 'https://via.placeholder.com/500x500?text=No+Image'
                      }
                      alt={p.name}
                    />
                    <div className="lab-product-info">
                      <h5>{p.name}</h5>
                      <p className="para">{p.unit || p.description}</p>
                      <button className="lab-enquire-btn">Enquire Now</button>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}

          {totalPages > 1 && (
            <div className="lab-page-tabs">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) => (
                <button
                  key={n}
                  className={`lab-page-tab-btn ${n === safePage ? 'active' : ''}`}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <Reveal animation="fade-in" duration="duration-medium">
          <div className="container text-center">
            <h2 className="main-heads">
              Need A <span>Custom Equipment List?</span>
            </h2>
            <p className="para">
              Share your requirements and we'll prepare a tailored quotation
              for your institution or lab.
            </p>
            <button className="botn">Request Quote</button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export default LaboratoryEquipments
