import React from 'react'
import "../style/Export.css"
import Reveal from '../components/Reveal'
import Media from '../components/Media'

function Export() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container mt-5">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation='slide-in-left' duration='duration-medium'>
                <div className="export-img">
                  <Media id={40} alt="Global Export" />
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation='slide-in-top' duration='duration-medium'>
                <h2 className="export-title mt-3">
                  Delivering Scientific Excellence <span>Across the Globe</span>
                </h2>
              </Reveal>

              <Reveal animation='slide-in-right' duration='duration-medium'>
                <p className="para mt-4">
                  We proudly export premium laboratory glassware and scientific
                  equipment to customers worldwide. Our commitment to quality,
                  secure packaging, and timely delivery has earned the trust of
                  educational institutions, laboratories, and industrial clients.
                </p>

                <div className="row mt-4">
                  <div className="col-xxl-6 mb-4">
                    <div className="export">
                      <h5>20+ Countries</h5>
                      <p className='para'>Successfully supplying products to international markets.</p>
                    </div>
                  </div>

                  <div className="col-xxl-6 mb-4">
                    <div className="export">
                      <h5>Quality Assurance</h5>
                      <p className='para'>Every shipment undergoes strict quality inspection.</p>
                    </div>
                  </div>

                  <div className="col-xxl-6 mb-4">
                    <div className="export">
                      <h5>Export Packaging</h5>
                      <p className='para'>Safe packaging designed to minimize transit damage.</p>
                    </div>
                  </div>

                  <div className="col-xxl-6 mb-4">
                    <div className="export">
                      <h5>On-Time Delivery</h5>
                      <p className='para'>Reliable logistics for prompt global deliveries.</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal animation='fade-in' duration='duration-slow' className='text-center'>
                <button className="botn">
                  Request Export Quote
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section >

      <section className="sec1 py-5">
        <div className="container">
          <div className="text-center mb-5">
            <Reveal animation='fade-in' duration='duration-medium'>
              <h2 className="export-title">
                Our Ex<span>port Process</span>
              </h2>
            </Reveal>
            <p className="para">
              From inquiry to international delivery, we ensure a smooth,
              transparent, and reliable export experience.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-xxl-3 col-md-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="process-card">
                  <div className="number">01</div>
                  <i className="fa-solid fa-envelope process-icon"></i>
                  <h4>Inquiry</h4>
                  <p className="para">
                    Share your product requirements and destination country.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-md-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="process-card">
                  <div className="number">02</div>
                  <i className="fa-solid fa-file-invoice process-icon"></i>
                  <h4>Quotation</h4>
                  <p className="para">
                    Receive a detailed quotation with pricing and delivery information.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-md-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="process-card">
                  <div className="number">03</div>
                  <i className="fa-solid fa-box-open process-icon"></i>
                  <h4>Production</h4>
                  <p className="para">
                    Products are manufactured, inspected and securely packed.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-md-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="process-card">
                  <div className="number">04</div>
                  <i className="fa-solid fa-ship process-icon"></i>
                  <h4>Shipping</h4>
                  <p className="para">
                    Orders are dispatched with complete export documentation.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xxl-6">
              <Reveal animation='slide-in-left' duration='duration-medium'>
                <div className="export-img">
                  <Media id={42} alt="Global Export" />
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation='slide-in-right' duration='duration-medium'>
                <h2 className='export-title'>Secure <span>Export Packaging</span></h2>
                <p className="para">
                  Every shipment is carefully packed using export-grade
                  materials to ensure maximum protection during international
                  transportation.
                </p>
                <ul className="export-list">
                  <li className='para'>Wooden Crates</li>
                  <li className='para'>Bubble Wrap Protection</li>
                  <li className='para'>Moisture Resistant Packing</li>
                  <li className='para'>Fragile Handling Labels</li>
                  <li className='para'>Custom Packaging Available</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <div className="container">
          <Reveal animation='slide-in-bottom' duration='duration-medium'>
            <div className="text-center mb-5">
              <h2 className='export-title'>Ship<span>ping & Logistics</span></h2>
              <p className="para">
                Reliable worldwide shipping through trusted logistics partners.
              </p>
            </div>
          </Reveal>
          <div className="row g-4">
            <div className="col-xxl-4">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="export-card">
                  <i className="fa-solid fa-ship"></i>
                  <h4 className='export-head'>Sea Freight</h4>
                  <p className='para'>Cost-effective international shipping for bulk orders.</p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-4">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="export-card">
                  <i className="fa-solid fa-plane"></i>
                  <h4 className='export-head'>Air Freight</h4>
                  <p className='para'>Fast worldwide delivery for urgent shipments.</p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-4">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="export-card">
                  <i className="fa-solid fa-truck-fast"></i>
                  <h4 className='export-head'>Road Transport</h4>
                  <p className='para'>Efficient domestic transportation to ports and airports.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xxl-6">
              <Reveal animation='slide-in-left' duration='duration-medium'>
                <h2 className='export-title'>Count<span>ries We Serve</span></h2>
                <p className="para">
                  We proudly export laboratory glassware and scientific equipment
                  to customers across Asia, Europe, Africa, the Middle East,
                  North America, and other international markets.
                </p>
                <div className="row">
                  <div className="col-xxl-6">
                    <ul className="export-list">
                      <li className='para'>Asia</li>
                      <li className='para'>Europe</li>
                      <li className='para'>Africa</li>
                    </ul>
                  </div>

                  <div className="col-xxl-6">
                    <ul className="export-list">
                      <li className='para'>Middle East</li>
                      <li className='para'>North America</li>
                      <li className='para'>Oceania</li>
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation='slide-in-right' duration='duration-medium'>
                <div className="export-img">
                  <Media id={41} alt="Global Export" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section >

      <section className="sec1 py-5">
        <div className="container">
          <Reveal animation='fade-in' duration='duration-medium'>
            <h2 className="export-title text-center mb-5">
              Expo<span>rt Documentation</span>
            </h2>
          </Reveal>
          <div className="row g-4">
            <div className="col-xxl-3 col-md-6">
              <Reveal animation='slide-in-left' duration='duration-medium'>
                <div className="doc-card">
                  <h2 className="export-hea">Commercial Invoice</h2>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-md-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="doc-card">
                  <h2 className="export-hea">Packing List</h2>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-md-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="doc-card">
                  <h2 className="export-hea">Certificate of Origin</h2>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-md-6">
              <Reveal animation='slide-in-right' duration='duration-medium'>
                <div className="doc-card">
                  <h2 className="export-hea">Bill of Lading</h2>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-xxl-3">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <h2 className='export-head'>20+</h2>
                <p className='para'>Countries Served</p>
              </Reveal>
            </div>

            <div className="col-xxl-3">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <h2 className='export-head'>100+</h2>
                <p className='para'>International Clients</p>
              </Reveal>
            </div>

            <div className="col-xxl-3">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <h2 className='export-head'>15+</h2>
                <p className='para'>Years Experience</p>
              </Reveal>
            </div>

            <div className="col-xxl-3">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <h2 className='export-head'>1000+</h2>
                <p className='para'>Successful Shipments</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 py-5">
        <Reveal animation='fade-in' duration='duration-medium'>
          <div className="container text-center">
            <h2 className='export-title'>
              Ready to <span>Import From India?</span>
            </h2>
            <p className="para">
              Contact our export team today for quotations,
              catalogues and customized solutions.
            </p>
            <button className="botn">
              Request Quote
            </button>
          </div>
        </Reveal>
      </section>
    </div >
  )
}

export default Export
