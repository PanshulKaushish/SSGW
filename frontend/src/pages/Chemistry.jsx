import React from 'react'
import '../style/Chemistry.css'
import Reveal from '../components/Reveal'

const products = [
  { name: 'Erlenmeyer Flask', spec: 'Borosilicate glass, 100ml - 2L' },
  { name: 'Volumetric Flask', spec: 'Class A precision, 50ml - 1L' },
  { name: 'Burette & Stand', spec: 'Glass stopcock, 25ml & 50ml' },
  { name: 'Test Tube Rack Set', spec: 'Acid-resistant, 12/24 hole' },
  { name: 'Reagent Bottles', spec: 'Amber & clear glass, 100ml - 1L' },
  { name: 'Bunsen Burner', spec: 'Brass, adjustable flame' },
]

function Chemistry() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-head">
                  Chemistry Lab
                  <span> Equipment</span>
                </h1>
                <p className="para mt-4">
                  Precision glassware and reagent-handling equipment
                  manufactured to strict tolerances, trusted by teaching labs,
                  research facilities, and industrial QC departments.
                </p>
                <button className="botn">Request Catalogue</button>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <div className="chem-hero-img">
                  {/* IMG: Wide shot of chemistry glassware - flasks, burettes, beakers with colored liquids */}
                  <img
                    src="https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=1000&q=80"
                    alt="Chemistry Lab Equipment"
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
              <span className="chem-tag">WHY CHOOSE OUR RANGE</span>
              <h2 className="main-heads mt-3">Precision You Can Measure</h2>
            </div>
          </Reveal>

          <div className="row g-4">
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in">
                <div className="chem-feature-card">
                  <i className="fa-solid fa-vial"></i>
                  <h5>Class A Accuracy</h5>
                  <p className="para">Calibrated glassware meeting international tolerance standards.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-200">
                <div className="chem-feature-card">
                  <i className="fa-solid fa-temperature-half"></i>
                  <h5>Heat Resistant</h5>
                  <p className="para">Borosilicate construction withstands rapid temperature change.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-400">
                <div className="chem-feature-card">
                  <i className="fa-solid fa-shield-halved"></i>
                  <h5>Chemical Resistant</h5>
                  <p className="para">Built to handle acids, solvents, and reactive reagents safely.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-600">
                <div className="chem-feature-card">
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
              <span className="chem-tag">OUR PRODUCTS</span>
              <h2 className="main-heads mt-3">Chemistry Equipment Range</h2>
              <p className="para mt-2">A snapshot of what we manufacture and supply.</p>
            </div>
          </Reveal>

          <div className="row g-4">
            {products.map((p, i) => (
              <div className="col-xxl-4 col-md-6" key={p.name}>
                <Reveal animation="zoom-in" delay={i % 3 === 1 ? 'delay-200' : i % 3 === 2 ? 'delay-400' : ''}>
                  <div className="chem-product-card">
                    {/* IMG: Product photo of the item on a plain white/light background, studio lighting */}
                    <img
                      src={`https://images.unsplash.com/photo-1616091238212-59e8bcb7b8f9?w=500&q=80&sig=${i}`}
                      alt={p.name}
                    />
                    <div className="chem-product-info">
                      <h5>{p.name}</h5>
                      <p className="para">{p.spec}</p>
                      <button className="chem-enquire-btn">Enquire Now</button>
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
              Need A <span>Custom Chemistry Equipment List?</span>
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

export default Chemistry
