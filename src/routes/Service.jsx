import React from 'react'
import Navbar from '../components/Navbar'
import Hero from './Hero'
import Footer from '../components/Footer'
import Trip from '../components/Trip'
function Service() {
    return (
        <div>
        <Navbar/>
                  <Hero
        cName="hero-about"
        heroImg="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        tittle="Services"
        btnClass="about-btn"
      />
      <Trip/>
      <Footer/>
        </div>
    )
}

export default Service
