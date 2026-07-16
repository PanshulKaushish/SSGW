import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Media from './Media'

function Header() {
  return (
    <div>
      <header className="custom-navbar">
        <nav className="navbar navbar-expand-lg py-3">
          <div className="container">
            <NavLink to="/">
              <Media id={44} alt="Logo" className="logo" />
            </NavLink>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNavContent"
              aria-controls="mainNavContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse justify-content-center" id="mainNavContent">
              <ul className="navbar-nav gap-4">
                <li className="nav-item">
                  <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Home</NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>About-us</NavLink>
                </li>

                <li className="nav-item dropdown">
                  <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Products</a>
                  <ul className="dropdown-menu">
                    <li>
                      <NavLink to="/categories/biology" className={({ isActive }) => isActive ? "dropdown-item active" : "dropdown-item"}>Biology Equipments</NavLink>
                    </li>
                    <li>
                      <NavLink to="/categories/chemistry" className={({ isActive }) => isActive ? "dropdown-item active" : "dropdown-item"}>Chemistry Equipments</NavLink>
                    </li>
                    <li>
                      <NavLink to="/categories/laboratoryEquipments" className={({ isActive }) => isActive ? "dropdown-item active" : "dropdown-item"}>Laboratory Equipments</NavLink>
                    </li>
                    <li>
                      <NavLink to="/categories/borosilcateGlassware" className={({ isActive }) => isActive ? "dropdown-item active" : "dropdown-item"}>Borosilcate Glassware</NavLink>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <NavLink to="/export" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Export</NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Contact-us</NavLink>
                </li>
              </ul>
            </div>

            <div className="d-none d-lg-block">
              <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}><i className="fa-regular fa-user"></i></NavLink>
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}

export default Header
