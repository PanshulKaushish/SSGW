import React from 'react'
import '../style/Footer.css'
import { Link } from 'react-router-dom'
import Media from './Media'

function Footer() {
  return (
    <div>
      <footer className="footer">
        <div className="container">
          <div className="row gy-5">
            <div className="col-xxl-4 col-xl-4 col-lg-6">
              <div className="f-logo">
                <Media id={44} alt="Logo" />
              </div>
              <p className="footer-text mt-4">
                We are a trusted manufacturer and exporter of scientific laboratory
                glassware and laboratory equipment, delivering quality products to
                educational institutions, laboratories, research centers, and
                industrial clients worldwide.
              </p>

              <div className="social-icons mt-4">
                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#"><i className="fa-brands fa-instagram"></i></a>
                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="#"><i className="fa-brands fa-youtube"></i></a>
              </div>
            </div>

            <div className="col-xxl-2 col-xl-2 col-lg-6">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/categories/chemistry">Products</Link></li>
                <li><Link to="/export">Export</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            <div className="col-xxl-3 col-xl-3 col-lg-6">
              <h4>Product Categories</h4>
              <ul className="footer-links">
                <li><Link to="/categories/biology">Biology Lab Equipment</Link></li>
                <li><Link to="/categories/chemistry">Chemistry Lab Equipment</Link></li>
                <li><Link to="/categories/laboratoryEquipments">Laboratory Equipment</Link></li>
                <li><Link to="/categories/borosilcateGlassware">Borosilicate Scientific Glassware</Link></li>
              </ul>
            </div>

            <div className="col-xxl-3 col-xl-3 col-lg-6">
              <h4>Contact Us</h4>
              <ul className="footer-contact">
                <li>
                  <i className="fa-solid fa-location-dot"></i>
                  Ambala Cantt, Haryana, India
                </li>
                <li>
                  <i className="fa-solid fa-phone"></i>
                  +91 XXXXX XXXXX
                </li>
                <li>
                  <i className="fa-solid fa-envelope"></i>
                  info@company.com
                </li>
                <li>
                  <i className="fa-solid fa-globe"></i>
                  www.company.com
                </li>
              </ul>
            </div>
          </div>
          <hr />
          <div className="footer-bottom">
            <p>
              © 2026 SSGW. All Rights Reserved.
            </p>
            <p>
              Designed & Developed by Panshul Kaushish
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
