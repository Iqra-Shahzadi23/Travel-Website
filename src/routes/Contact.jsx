import React from 'react'
import Navbar from '../components/Navbar'
import Hero from './Hero'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'
function Contact() {
    return (
        <div>
        <Navbar/>
              <Hero
        cName="hero-about"
        heroImg="https://plus.unsplash.com/premium_photo-1757322537387-56f559230a0b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        tittle="Contact"
        btnClass="about-btn"
      />
      <ContactForm/>
      <Footer/>
        </div>
    )
}

export default Contact
