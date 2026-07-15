import React from 'react'
import '../style/Laboratory-instruments.css'
import Reveal from '../components/Reveal'

const products = [
  { name: 'Digital Weighing Balance', spec: '0.001g precision, 200g - 5kg capacity' },
  { name: 'Hot Air Oven', spec: 'Digital control, 20L - 250L' },
  { name: 'Centrifuge Machine', spec: '4/8/12 tube capacity, digital timer' },
  { name: 'Autoclave', spec: 'Vertical, 12L - 50L, digital display' },
  { name: 'pH Meter', spec: 'Digital, 0-14 pH range with calibration' },
  { name: 'Water Distillation Unit', spec: '4L/hr - 20L/hr output' },
]

function LaboratoryEquipments() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-head">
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

            <div className="col-xxl-6">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <div className="lab-hero-img">
                  {/* IMG: Wide shot of laboratory instruments - weighing balance, autoclave, centrifuge on a bench */}
                  <img
                    src="https://images.unsplash.com/photo-1581093458791-9d42e3c7e117?w=1000&q=80"
                    alt="Laboratory Equipment"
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
            {products.map((p, i) => (
              <div className="col-xxl-4 col-md-6" key={p.name}>
                <Reveal animation="zoom-in" delay={i % 3 === 1 ? 'delay-200' : i % 3 === 2 ? 'delay-400' : ''}>
                  <div className="lab-product-card">
                    {/* IMG: Product photo of the item on a plain white/light background, studio lighting */}
                    <img
                      src={`https://images.unsplash.com/photo-1581093458791-9d42e3c7e117?w=500&q=80&sig=${i}`}
                      alt={p.name}
                    />
                    <div className="lab-product-info">
                      <h5>{p.name}</h5>
                      <p className="para">{p.spec}</p>
                      <button className="lab-enquire-btn">Enquire Now</button>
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
