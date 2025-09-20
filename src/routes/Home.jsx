import React from "react";
import Navbar from "../components/Navbar";
import Hero from "./Hero";
import pic1 from "../pics/pic1.jpg";
import Destination from "../components/Destination";
import Trip from "../components/Trip";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero
        cName="hero"
        heroImg={pic1}
        tittle="Your Journey Your Story"
        text="Choose Your Favourite Destination! "
        buttonText="Travel Plan"
        url="/"
        btnClass="show"
      />
      <Destination/>
      <Trip/>
      <Footer/>
    </div>
  );
}

export default Home;
