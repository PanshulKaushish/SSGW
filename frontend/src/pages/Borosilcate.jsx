import React from 'react'
import '../style/Borosilcate.css'
import Reveal from '../components/Reveal'

const products = [
  { name: 'Beakers', spec: 'Griffin low form, 50ml - 5L' },
  { name: 'Measuring Cylinders', spec: 'Hexagonal base, 10ml - 2L' },
  { name: 'Round Bottom Flasks', spec: 'Single & multi-neck, 50ml - 5L' },
  { name: 'Desiccators', spec: 'With porcelain plate, 150mm - 300mm' },
  { name: 'Funnels', spec: 'Short & long stem, 50mm - 200mm' },
  { name: 'Condensers', spec: 'Liebig & Graham type, various lengths' },
]

function Borosilcate() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-head">
                  Borosilicate
                  <span> Glassware</span>
                </h1>
                <p className="para mt-4">
                  Manufactured from premium borosilicate glass for thermal
                  shock resistance and long service life, our glassware range
                  serves laboratories and industries that demand consistency.
                </p>
                <button className="botn">Request Catalogue</button>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <div className="boro-hero-img">
                  {/* IMG: Wide shot of clear borosilicate glassware - beakers, flasks, condensers on a lab bench */}
                  <img
                    src="https://images.unsplash.com/photo-1616091238212-59e8bcb7b8f9?w=1000&q=80"
                    alt="Borosilicate Glassware"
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
              <span className="boro-tag">WHY CHOOSE OUR RANGE</span>
              <h2 className="main-heads mt-3">Clarity That Lasts</h2>
            </div>
          </Reveal>

          <div className="row g-4">
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in">
                <div className="boro-feature-card">
                  <i className="fa-solid fa-fire"></i>
                  <h5>Thermal Shock Resistant</h5>
                  <p className="para">Withstands rapid heating and cooling without cracking.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-200">
                <div className="boro-feature-card">
                  <i className="fa-solid fa-gem"></i>
                  <h5>Optical Clarity</h5>
                  <p className="para">High-transparency glass for accurate visual reading.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-400">
                <div className="boro-feature-card">
                  <i className="fa-solid fa-weight-hanging"></i>
                  <h5>Durable Build</h5>
                  <p className="para">Thicker wall construction for extended lab lifespan.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-3 col-md-6">
              <Reveal animation="zoom-in" delay="delay-600">
                <div className="boro-feature-card">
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
              <span className="boro-tag">OUR PRODUCTS</span>
              <h2 className="main-heads mt-3">Borosilicate Glassware Range</h2>
              <p className="para mt-2">A snapshot of what we manufacture and supply.</p>
            </div>
          </Reveal>

          <div className="row g-4">
            {products.map((p, i) => (
              <div className="col-xxl-4 col-md-6" key={p.name}>
                <Reveal animation="zoom-in" delay={i % 3 === 1 ? 'delay-200' : i % 3 === 2 ? 'delay-400' : ''}>
                  <div className="boro-product-card">
                    {/* IMG: Product photo of the item on a plain white/light background, studio lighting */}
                    <img
                      src={`https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=500&q=80&sig=${i}`}
                      alt={p.name}
                    />
                    <div className="boro-product-info">
                      <h5>{p.name}</h5>
                      <p className="para">{p.spec}</p>
                      <button className="boro-enquire-btn">Enquire Now</button>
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
              Need A <span>Custom Glassware List?</span>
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

export default Borosilcate
