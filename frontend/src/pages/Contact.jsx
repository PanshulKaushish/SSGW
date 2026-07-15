import React from 'react'
import Reveal from '../components/Reveal'
import '../style/Contact.css'

function Contact() {
  return (
    <div>
      <section className="hero-sec">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xxl-7 col-xl-7">
              <Reveal animation="slide-in-left" duration="duration-medium">
                <h1 className="main-head mt-3">
                  Let's Build Better
                  <span> Scientific Solutions</span>
                </h1>
                <p className="para mt-4">
                  Whether you're looking for laboratory equipment,
                  borosilicate scientific glassware, or customized
                  manufacturing solutions, our team is ready to assist.
                  Reach out to us for product information, quotations,
                  export inquiries, or technical support.
                </p>
                <div className="contact-hero-btn">
                  <button className="botn">
                    Send Enquiry
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-5 col-xl-5">
              <Reveal animation="slide-in-right" duration="duration-medium">
                <div className="contact-hero-img">
                  {/* 
                  <img
                    src={contactHero}
                    alt="Contact Us"
                  /> */}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-xxl-5">
              <Reveal animation="slide-in-left">
                <span className="contact-tag">
                  GET IN TOUCH
                </span>
                <h2 className="main-heads mt-3">
                  We'd Love To
                  <span> Hear From You</span>
                </h2>
                <p className="para mt-4">
                  Whether you have product inquiries, require technical
                  assistance, or are interested in becoming our
                  international distributor, our team is ready to help.
                </p>
              </Reveal>
              <div className="row mt-5 gy-4">
                <div className="col-xxl-12">
                  <Reveal animation="slide-in-left">
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fa-solid fa-location-dot"></i>
                      </div>
                      <div>
                        <h5>Office Address</h5>
                        <p className="para">
                          123 Industrial Area,
                          Ambala Cantt,
                          Haryana, India
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div className="col-xxl-12">
                  <Reveal animation="slide-in-left" delay="delay-100">
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fa-solid fa-phone"></i>
                      </div>
                      <div>
                        <h5>Call Us</h5>
                        <p className="para">
                          +91 XXXXX XXXXX
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div className="col-xxl-12">
                  <Reveal animation="slide-in-left" delay="delay-200">
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fa-solid fa-envelope"></i>
                      </div>
                      <div>
                        <h5>Email Address</h5>
                        <p className="para">
                          info@company.com
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div className="col-xxl-12">
                  <Reveal animation="slide-in-left" delay="delay-300">
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fa-solid fa-globe"></i>
                      </div>
                      <div>
                        <h5>Export Support</h5>
                        <p className="para">
                          Worldwide Export &
                          International Shipping
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>

            <div className="col-xxl-7">
              {/* <img src={contactForm} alt="" /> */}
            </div>
          </div>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <Reveal animation="slide-in-right">
            <div className="contact-form">
              <span className="contact-tag">
                SEND AN ENQUIRY
              </span>
              <h2 className="main-head mt-3">
                Request a
                <span> Free Quote</span>
              </h2>
              <p className="para mt-3 mb-5">
                Complete the form below and our team will get back to you
                with pricing, product details, and export assistance.
              </p>
              <form>
                <div className="row">
                  <div className="col-xxl-6 col-md-6 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-100">
                      <input type="text" className="form-control" placeholder="Full Name" />
                    </Reveal>
                  </div>

                  <div className="col-xxl-6 col-md-6 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-200">
                      <input type="email" className="form-control" placeholder="Email Address" />
                    </Reveal>
                  </div>

                  <div className="col-xxl-6 col-md-6 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-300">
                      <input type="tel" className="form-control" placeholder="Phone Number" />
                    </Reveal>
                  </div>

                  <div className="col-xxl-6 col-md-6 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-400">
                      <input type="text" className="form-control" placeholder="Company Name" />
                    </Reveal>
                  </div>

                  <div className="col-xxl-6 col-md-6 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-500">
                      <input type="text" className="form-control" placeholder="Country" />
                    </Reveal>
                  </div>

                  <div className="col-xxl-6 col-md-6 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-600">
                      <select className="form-select">
                        <option>Select Product Category</option>
                        <option>Chemistry Lab Equipment</option>
                        <option>Biology Lab Equipment</option>
                        <option>Laboratory Equipment</option>
                        <option>Borosilicate Glassware</option>
                      </select>
                    </Reveal>
                  </div>

                  <div className="col-xxl-12 mb-4">
                    <Reveal animation="fade-in-top" delay="delay-700">
                      <textarea rows="6" className="form-control" placeholder="Write Your Enquiry..."></textarea>
                    </Reveal>
                  </div>

                  <div className="col-xxl-12">
                    <Reveal animation="zoom-in" delay="delay-800" className='text-center'>
                      <button type="submit" className="botn">Send Enquiry</button>
                    </Reveal>
                  </div>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <Reveal animation="fade-in">
            <div className="text-center mb-5">
              <span className="contact-tag">
                WHY CONTACT US
              </span>
              <h2 className="main-heads mt-3">
                We're Here To
                <span> Help You</span>
              </h2>
              <p className="para mt-3">
                From product selection to export assistance, our team provides prompt and professional support for every enquiry.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in">
                <div className="why-contact-card">
                  <i className="fa-solid fa-headset"></i>
                  <h5>Quick Response</h5>
                  <p className="para">
                    Our team responds promptly to product enquiries and quotation requests.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in" delay="delay-200">
                <div className="why-contact-card">
                  <i className="fa-solid fa-user-tie"></i>
                  <h5>Expert Guidance</h5>
                  <p className="para">
                    Receive professional recommendations based on your laboratory requirements.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in" delay="delay-400">
                <div className="why-contact-card">
                  <i className="fa-solid fa-earth-americas"></i>
                  <h5>Export Support</h5>
                  <p className="para">
                    Dedicated assistance for international orders, documentation, and shipping.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-3 col-lg-6">
              <Reveal animation="zoom-in" delay="delay-600">
                <div className="why-contact-card">
                  <i className="fa-solid fa-handshake"></i>
                  <h5>Reliable Partnership</h5>
                  <p className="para">
                    Building long-term relationships through quality products and dependable service.
                  </p>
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
              <span className="contact-tag">
                OUR LOCATION
              </span>
              <h2 className="main-head mt-3">
                Visit Our
                <span> Office & Facility</span>
              </h2>
              <p className="para mt-3">
                We welcome customers, distributors, and business partners to
                visit our manufacturing facility and discuss their laboratory
                equipment requirements.
              </p>
            </div>
          </Reveal>

          <div className="row g-4 mb-5">
            <div className="col-xxl-4 col-lg-4">
              <Reveal animation="slide-in-left">
                <div className="map-card">
                  <i className="fa-solid fa-location-dot"></i>
                  <h5>Office Address</h5>
                  <p className="para">
                    123 Industrial Area,<br />
                    Ambala Cantt,<br />
                    Haryana, India
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-4 col-lg-4">
              <Reveal animation="zoom-in">
                <div className="map-card">
                  <i className="fa-solid fa-clock"></i>
                  <h5>Business Hours</h5>
                  <p className="para">
                    Monday - Saturday<br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="col-xxl-4 col-lg-4">
              <Reveal animation="slide-in-right">
                <div className="map-card">
                  <i className="fa-solid fa-route"></i>
                  <h5>Easy To Reach</h5>
                  <p className="para">
                    Conveniently located with easy road access for
                    visitors and logistics partners.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal animation="fade-in">
            <div className="google-map">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d860.9253908051002!2d76.87807121277122!3d30.3310055347075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fb6842a526e17%3A0xb6ccf8487f700ef8!2s241%2C%20Ashok%20Nagar%2C%20Pooja%20Vihar%2C%20Mahesh%20Nagar%2C%20Ambala%2C%20Ambala%20Cantt%2C%20Haryana%20133006!5e0!3m2!1sen!2sin!4v1783610556549!5m2!1sen!2sin" width="100%" height="500" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Company Location"></iframe>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec1">
        <div className="container">
          <Reveal animation="fade-in">
            <div className="text-center mb-5">
              <span className="contact-tag">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="main-head mt-3">
                Find Answers To
                <span> Common Questions</span>
              </h2>
              <p className="para mt-3">
                Here are some of the most common questions about our products,
                exports, and services.
              </p>
            </div>
          </Reveal>

          <div className="row justify-content-center">
            <div className="col-xxl-9">
              <Reveal animation="fade-in-top">
                <div className="accordion custom-accordion" id="faqAccordion">
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqOne">
                        Do you export laboratory equipment internationally?
                      </button>
                    </h2>
                    <div id="faqOne" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">
                        Yes, we export scientific laboratory equipment and
                        borosilicate glassware to customers across multiple
                        countries with secure packaging and reliable logistics.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqTwo">
                        Can I request a customized quotation?
                      </button>
                    </h2>
                    <div id="faqTwo" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">
                        Absolutely. Simply submit your enquiry with the
                        required products and quantities, and our team will
                        provide a detailed quotation.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqThree">
                        What industries do you serve?
                      </button>
                    </h2>
                    <div id="faqThree" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">
                        Our products are widely used in schools,
                        colleges, universities, research laboratories,
                        hospitals, pharmaceutical companies, and industrial
                        laboratories.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqFour">
                        How can I contact your sales team?
                      </button>
                    </h2>
                    <div id="faqFour" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">
                        You can contact us through our enquiry form,
                        email, or phone. Our team will respond as quickly
                        as possible.
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="sec1 contact-cta">
        <div className="container">
          <Reveal animation="fade-in">
            <div className="cta-box text-center">
              <span className="contact-tag">
                LET'S WORK TOGETHER
              </span>
              <h2 className="main-head mt-3">
                Ready to Partner with a
                <span> Trusted Manufacturer?</span>
              </h2>
              <p className="para mt-4 mx-auto cta-text">
                Whether you're looking for laboratory equipment, scientific
                glassware, or customized manufacturing solutions, our team is
                here to help. Contact us today and let us provide the right
                products for your laboratory and research needs.
              </p>
              <div className="cta-buttons mt-5">
                <button className="botn me-3">
                  Request a Quote
                </button>
                <button className="cta-btn-secondary">
                  View Products
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Contact
