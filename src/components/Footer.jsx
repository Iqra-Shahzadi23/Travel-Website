import React from "react";
import "./FooterStyles.css";

function Footer() {
  return (
    <div className="footer">
      <div className="top">
        <div>
          <h1>Trippy</h1>
          <p>Choose you dream destination</p>
        </div>

        <div>
          <a href="/">
            <i className="fa-brands fa-facebook-square  "></i>
          </a>
          <a href="/">
            <i className="fa-brands fa-instagram-square  "></i>
          </a>
          <a href="/">
            <i className="fa-brands fa-twitter-square  "></i>
          </a>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h4>Project</h4>
          <a href="/">ChangeLogs</a>
          <a href="/">Status</a>
          <a href="/">Liscense</a>
          <a href="/">All versions</a>
        </div>
        <div>
          <h4>Destinations</h4>
          <a href="/">Top Places</a>
          <a href="/">Recent Trips</a>
          <a href="/">Travel Guides</a>
          <a href="/">Hidden Gems</a>
        </div>

        <div>
          <h4>Travel Services</h4>
          <a href="/">Hotel Booking</a>
          <a href="/">Flight Deals</a>
          <a href="/">Tour Packages</a>
          <a href="/">Travel Insurance</a>
        </div>

        <div>
          <h4>About Us</h4>
          <a href="/">Our Story</a>
          <a href="/">Blog</a>
          <a href="/">Contact</a>
          <a href="/">FAQs</a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
