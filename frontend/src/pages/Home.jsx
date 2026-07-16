import React from 'react'
import "../style/Home.css"
import '../style/mobile.css'
import Reveal from '../components/Reveal'
import { Link } from 'react-router-dom'
import Media from '../components/Media'
import bg from '../assets/bg-1.jpg'

function Home() {
  return (
    <div>
      <section className="hero" style={{backgroundImage: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(${bg})`}}>
        <div className="container">
          <Reveal animation='slide-in-bottom' duration="duration-medium">
            <h1 className="main-head">Advanced Scientific Equipment <br /><span>Built for Accuracy and Innovation</span> <br />Contact us Today!</h1>
          </Reveal>
          <Reveal animation='slide-in-top' duration='duration-medium'>
            <p className="main-para">
              We ensure the highest efficiency levels <br />solutions for physics, Chemistry, and electronic Laboratory.
            </p>
            <div className="text-center">
              <button className='botn'>Get Started</button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-xxl-6">
              <Reveal animation='slide-in-left' duration='duration-medium'>
                <div className="img-wrapper">
                  <Media id={43} alt="" />
                  <Reveal animation='scale-in-center' duration='duration-medium'>
                    <div className="box">
                      <ul className="why">
                        <li className="choose">ISO 9001 Certified Manufacturing Facility</li>
                        <li className="choose">High-Grade Borosilicate Glass 3.3</li>
                        <li className="choose">Strict Quality Inspection Process</li>
                        <li className="choose">Bulk Production Capacity</li>
                        <li className="choose">Competitive Export Pricing</li>
                        <li className="choose">Secure Export Packaging</li>
                        <li className="choose">OEM & Private Label Manufacturing</li>
                      </ul>
                    </div>
                  </Reveal>
                </div>
              </Reveal>
            </div>
            <div className="col-xxl-5">
              <Reveal animation='slide-in-right' duration='duration-medium'>
                <h6 className="h-head">WHO WE ARE</h6>
                <h2 className="home-head">Engineering Excellence in <span>Scientific Instrumentation</span></h2>
                <p className="para">
                  The scientific instrumentation industry plays a vital role in driving global progress, and at <b>Shamboo Scientific Glass Works</b>, we are committed to meeting the evolving needs of modern industries. As an <b>ISO 9001:2015 certified manufacturer and exporter</b>, we specialize in high-quality laboratory glassware, laboratory glass equipment, and borosilicate glass equipment. Our products are crafted from premium materials to deliver reliable, durable, and cost-effective solutions tailored to our customers' requirements.
                </p>
                <div className="text-center mt-4">
                  <Link to="/about"><button className='botn ps-5 pe-5'>Discover more</button></Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <h2 className="h-head text-center">Why Choose Us?</h2>
          <div className="element-box">
            <div className="row">
              <div className="col-lg-3 col-6">
                <Reveal animation='slide-in-top' duration='duration-medium'>
                  <div className="home-box">
                    <i className="fa-solid fa-headset"></i>
                    <h4 className="box-head">Customers Satisfaction</h4>
                    <p className="para">
                      We are committed to delivering quality products, reliable service, and timely support to ensure complete customer satisfaction.
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-3 col-6">
                <Reveal animation='slide-in-top' duration='duration-medium' delay='delay-200'>
                  <div className="home-box">
                    <i className="fa-solid fa-boxes-stacked"></i>
                    <h4 className="box-head">Secure Packaging</h4>
                    <p className="para">
                      Our products are carefully packed using high-quality protective materials to ensure safe handling and damage-free delivery.
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-3 col-6">
                <Reveal animation='slide-in-top' duration='duration-medium' delay='delay-400'>
                  <div className="home-box">
                    <i className="fa-solid fa-globe"></i>
                    <h4 className="box-head">Global Export Presence</h4>
                    <p className="para">
                      Supplying high-quality laboratory glassware and scientific equipment to international markets with reliable service and timely delivery.
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-3 col-6">
                <Reveal animation='slide-in-top' duration='duration-medium' delay='delay-600'>
                  <div className="home-box">
                    <i className="fa-solid fa-truck-fast"></i>
                    <h4 className="box-head">Timely Delivery</h4>
                    <p className="para">
                      Efficient production planning and logistics management help ensure orders are delivered on schedule.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section >

      <section className="sec">
        <div className="container">
          <Reveal animation='fade-in' duration='duration-slow'>
            <h2 className="h-head text-center">Popular <span>Categories</span></h2>
          </Reveal>
          <div className="row">
            <div className="col-lg-3 col-6">
              <Reveal animation='zoom-in' duration='duration-medium'>
                <div className="popular-category">
                  <Link to="/categories/biology" className='category-Link'>
                    <Media id={37} alt="Biology - Lab - Equipments" className="cat-img" />
                    <h4 className="category-head">Biology Lab Equipments</h4>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-3 col-6">
              <Reveal animation='zoom-in' duration='duration-medium' delay='delay-200'>
                <div className="popular-category">
                  <Link to="/categories/chemistry" className='category-Link'>
                    <Media id={36} alt="Chemistry - Lab - Equipments" className="cat-img" />
                    <h4 className="category-head">Chemistry Lab Equipments</h4>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-3 col-6">
              <Reveal animation='zoom-in' duration='duration-medium' delay='delay-400'>
                <div className="popular-category">
                  <Link to="/categories/borosilcateGlassware" className='category-Link'>
                    <Media id={38} alt="Borosilcate - Glassware" className="cat-img" />
                    <h4 className="category-head">Borosilcate Glassware</h4>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-3 col-6">
              <Reveal animation='zoom-in' duration='duration-medium' delay='delay-600'>
                <div className="popular-category">
                  <Link to="/categories/laboratoryEquipments" className='category-Link'>
                    <Media id={39} alt="Laboratory - Equipments" className="cat-img" />
                    <h4 className="category-head">Laboratory Equipments</h4>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-xxl-5 mb-4 mb-lg-0">
              <Reveal animation='slide-in-left' duration='duration-medium'>
                <span className="h-head">GLOBAL EXPORT</span>
                <h2 className="home-head mt-3">
                  Trusted Exporter of Scientific <span>Equipment & Laboratory Glassware</span>
                </h2>
                <p className="para mt-4">
                  We proudly export high-quality laboratory glassware and scientific equipment
                  to customers worldwide. Our commitment to quality, secure packaging,
                  and timely delivery has made us a trusted partner in the global market.
                </p>

                <div className="row mt-4">
                  <div className="col-xxl-6 mb-3">
                    <div className="export-info">
                      <i className="fa-solid fa-earth-asia"></i>
                      <div>
                        <h5>Global Reach</h5>
                        <p className='para'>Serving customers across multiple countries.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-xxl-6 mb-3">
                    <div className="export-info">
                      <i className="fa-solid fa-box"></i>
                      <div>
                        <h5>Safe Packaging</h5>
                        <p className='para'>Export-grade packaging for secure transportation.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-xxl-6 mb-3">
                    <div className="export-info">
                      <i className="fa-solid fa-truck-fast"></i>
                      <div>
                        <h5>Fast Delivery</h5>
                        <p className='para'>Reliable logistics with timely worldwide shipping.</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-xxl-6 mb-3">
                    <div className="export-info">
                      <i className="fa-solid fa-award"></i>
                      <div>
                        <h5>Premium Quality</h5>
                        <p className='para'>Manufactured under strict quality standards.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Link to="/export">
                    <button className='botn ps-5 pe-5'>Discover more</button>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-7 text-center">
              <Reveal animation='slide-in-bottom' duration='duration-medium'>
                <Media id={3} alt="Global Export" className="img-fluid export-image" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 enquiry-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-5 col-xl-5 col-lg-5">
              <span className="h-head">
                GET IN TOUCH
              </span>
              <h2 className="home-head mt-3">
                Req<span>uest an Enquiry</span>
              </h2>
              <p className="para mb-4">
                Looking for laboratory glassware or scientific equipment?
                Fill out the enquiry form and our team will contact you with
                pricing, product details and export information.
              </p>

              <Reveal animation="slide-in-left" duration="duration-medium">
                <div className="contact-box">
                  <i className="fa-solid fa-phone"></i>
                  <div>
                    <h5>Call Us</h5>
                    <p className="para">+91 XXXXX XXXXX</p>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="slide-in-left" duration="duration-medium" delay="delay-200">
                <div className="contact-box">
                  <i className="fa-solid fa-envelope"></i>
                  <div>
                    <h5>Email Address</h5>
                    <p className="para">info@company.com</p>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="slide-in-left" duration="duration-medium" delay="delay-400">
                <div className="contact-box">
                  <i className="fa-solid fa-location-dot"></i>
                  <div>
                    <h5>Our Location</h5>
                    <p className="para">
                      Ambala Cantt, Haryana, India
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-7 col-xl-7 col-lg-7">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <form className="enquiry-form">
                  <div className="row">

                    <div className="col-xxl-6 col-md-6 mb-4">
                      <Reveal animation='fade-in-top'>
                        <input type="text" className="form-control" placeholder="Full Name" />
                      </Reveal>
                    </div>

                    <div className="col-xxl-6 col-md-6 mb-4">
                      <Reveal animation="fade-in-top" delay="delay-100">
                        <input type="email" className="form-control" placeholder="Email Address" />
                      </Reveal>
                    </div>

                    <div className="col-xxl-6 col-md-6 mb-4">
                      <Reveal animation="fade-in-top" delay="delay-200">
                        <input type="tel" className="form-control" placeholder="Phone Number" />
                      </Reveal>
                    </div>

                    <div className="col-xxl-6 col-md-6 mb-4">
                      <Reveal animation="fade-in-top" delay="delay-300">
                        <input type="text" className="form-control" placeholder="Country" />
                      </Reveal>
                    </div>

                    <div className="col-xxl-12 mb-4">
                      <Reveal animation="fade-in-top" delay="delay-400">
                        <select className="form-select">
                          <option>Select Product Category</option>
                          <option>Chemistry Lab Equipment</option>
                          <option>Biology Lab Equipment</option>
                          <option>Borosilicate Glassware</option>
                          <option>Laboratory Equipment</option>
                        </select>
                      </Reveal>
                    </div>

                    <div className="col-xxl-12 mb-4">
                      <Reveal animation="fade-in-top" delay="delay-500">
                        <textarea className="form-control" rows="5" placeholder="Write Your Enquiry..."></textarea>
                      </Reveal>
                    </div>


                    <div className="col-xxl-12 text-center">
                      <Reveal animation="zoom-in" duration='duration-medium'>
                        <button type="submit" className="botn">Send Enquiry</button>
                      </Reveal>
                    </div>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div >
  )
}

export default Home
