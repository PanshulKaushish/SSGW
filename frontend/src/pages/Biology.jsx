import React from 'react'
import '../style/Biology.css'
import Reveal from '../components/Reveal'

const products = [
  { name: 'Compound Microscope', spec: 'Binocular, 40x-1000x magnification' },
  { name: 'Dissection Kit', spec: 'Stainless steel, 12-piece set' },
  { name: 'Petri Dishes', spec: 'Borosilicate glass, 90mm & 100mm' },
  { name: 'Specimen Jars', spec: 'Wide mouth, 250ml to 5L' },
  { name: 'Slide & Cover Glass Set', spec: 'Pre-cleaned, 76x26mm' },
  { name: 'Incubator', spec: 'Digital, 20L - 150L capacity' },
]

function Biology() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-head">
                  Biology Lab
                  <span> Equipment</span>
                </h1>
                <p className="para mt-4">
                  From dissection tools to precision microscopes, our biology
                  equipment range is built for classrooms, research labs, and
                  healthcare institutions that need dependable, accurate
                  instruments every day.
                </p>
                <button className="botn">Request Catalogue</button>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <div className="bio-hero-img">
                  {/* IMG: Wide shot of a biology lab bench - microscope, petri dishes, specimen jars arranged neatly */}
                  <img
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1000&q=80"
                    alt="Biology Lab Equipment"
                  />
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
              <span className="bio-tag">WHY CHOOSE OUR RANGE</span>
              <h2 className="main-heads mt-3">Built For Accuracy</h2>
            </div>
          </Reveal>

          <div className="row g-4">
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in">
                <div className="bio-feature-card">
                  <i className="fa-solid fa-microscope"></i>
                  <h5>Precision Optics</h5>
                  <p className="para">Clear, distortion-free imaging for classroom and research use.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-200">
                <div className="bio-feature-card">
                  <i className="fa-solid fa-flask-vial"></i>
                  <h5>Lab-Grade Materials</h5>
                  <p className="para">Chemical-resistant glass and rust-proof stainless steel tools.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-400">
                <div className="bio-feature-card">
                  <i className="fa-solid fa-boxes-stacked"></i>
                  <h5>Bulk Availability</h5>
                  <p className="para">Stocked for institutional orders and classroom-sized sets.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-600">
                <div className="bio-feature-card">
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
              <span className="bio-tag">OUR PRODUCTS</span>
              <h2 className="main-heads mt-3">Biology Equipment Range</h2>
              <p className="para mt-2">A snapshot of what we manufacture and supply.</p>
            </div>
          </Reveal>

          <div className="row g-4">
            {products.map((p, i) => (
              <div className="col-xxl-4 col-md-6" key={p.name}>
                <Reveal animation="zoom-in" delay={i % 3 === 1 ? 'delay-200' : i % 3 === 2 ? 'delay-400' : ''}>
                  <div className="bio-product-card">
                    {/* IMG: Product photo of the item on a plain white/light background, studio lighting */}
                    <img
                      src={`https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&q=80&sig=${i}`}
                      alt={p.name}
                    />
                    <div className="bio-product-info">
                      <h5>{p.name}</h5>
                      <p className="para">{p.spec}</p>
                      <button className="bio-enquire-btn">Enquire Now</button>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <Reveal animation="fade-in" duration="duration-medium">
          <div className="container text-center">
            <h2 className="main-heads">
              Need A <span>Custom Biology Equipment List?</span>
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

export default Biology
