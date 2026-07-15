import React from 'react'
import '../style/About-us.css'
import Reveal from '../components/Reveal'
import Media from '../components/Media'

function AboutUs() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-5">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-head">
                  Trusted Manufacturer &
                  <span>   Global Exporter</span>
                </h1>
                <p className="para mt-4">
                  We are a leading manufacturer and exporter of premium laboratory glassware and scientific equipment, supplying educational institutions, research laboratories, healthcare organizations, and industrial clients across the globe. Our extensive product range is manufactured using high-quality materials and advanced production techniques to ensure precision, durability, and consistent performance. With a strong focus on innovation, quality assurance, and customer satisfaction, we are committed to delivering reliable scientific solutions that meet international standards and support scientific excellence worldwide.
                </p>
                <button className="botn">
                  Explore Products
                </button>
              </Reveal>
            </div>

            <div className="col-xxl-7">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <div className="about-hero-img">
                  <Media id={1} alt="About Us" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-6">
              <Reveal animation="slide-in-left">
                <div className="about-img">
                  <Media id={2} alt="About Company" />
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-6">
              <Reveal animation="slide-in-right">
                <span className="about-tag">
                  WHO WE ARE
                </span>
                <h2 className="main-heads mt-3">
                  Delivering Quality Through
                  <span> Innovation & Precision</span>
                </h2>
                <p className="para mt-4">
                  We are a trusted manufacturer and exporter of scientific laboratory equipment and borosilicate glassware, serving educational institutions, research laboratories, healthcare organizations, and industrial sectors worldwide.
                </p>
                <p className="para">
                  Our focus on quality, precision engineering, and customer satisfaction has enabled us to build long-term relationships with clients across domestic and international markets.
                </p>
              </Reveal>

              <div className="row mt-5">
                <div className="col-xxl-6 col-md-6">
                  <Reveal animation="zoom-in">
                    <div className="about-card">
                      <i className="fa-solid fa-award"></i>
                      <h5>Premium Quality</h5>
                      <p className="para">
                        Manufactured using premium materials and strict quality standards.
                      </p>
                    </div>
                  </Reveal>
                </div>

                <div className="col-xxl-6 col-md-6">
                  <Reveal animation="zoom-in" delay="delay-200">
                    <div className="about-card">
                      <i className="fa-solid fa-globe"></i>
                      <h5>Global Exports</h5>
                      <p className="para">
                        Delivering reliable scientific solutions to customers worldwide.
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <Reveal animation="fade-in">
            <div className="text-center mb-5">
              <span className="about-tag">
                COMPANY SNAPSHOT
              </span>
              <h2 className="main-heads mt-3">Our Journey In Numbers</h2>
              <p className="para mt-3">
                Trusted by institutions and laboratories through years of quality manufacturing.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in">
                <div className="snapshot-card">
                  <h2>20+</h2>
                  <p className="para">Countries Served</p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in" delay="delay-200">
                <div className="snapshot-card">
                  <h2>500+</h2>
                  <p className="para">Product Range</p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in" delay="delay-400">
                <div className="snapshot-card">
                  <h2>1000+</h2>
                  <p className="para">Happy Customers</p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in" delay="delay-600">
                <div className="snapshot-card">
                  <h2>15+</h2>
                  <p className="para">Years Experience</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
