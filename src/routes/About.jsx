import React from "react";
import Navbar from "../components/Navbar";
import Hero from "./Hero";
import Footer from "../components/Footer";
import AboutUs from "../components/AboutUs";
function About() {
  return (
    <div>
      <Navbar />
      <Hero
        cName="hero-about"
        heroImg="https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        tittle="About"
        btnClass="about-btn"
      />
      <AboutUs/>
      <Footer/>
    </div>
  );
}

export default About;
