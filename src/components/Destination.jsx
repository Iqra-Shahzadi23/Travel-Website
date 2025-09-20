import React from "react";
import "./DestinationStyles.css";
import DestinationData from "./DestinationData";

function Destination() {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>
        “Don’t just dream about places, go explore them — the world is waiting
        for you!”
      </p>
      <DestinationData
        className="first-des"
        heading="Istanbul, Turkey"
        text="Istanbul connects two continents — Europe and Asia — and is famous for
           its rich history, mosques, palaces, and vibrant bazaars. It’s a place
          where cultures meet and create an unforgettable experience."
        img1="https://plus.unsplash.com/premium_photo-1661955588369-b0d28de38b45?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        img2="https://images.unsplash.com/photo-1535916707207-35f97e715e1c?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />

      <DestinationData
        className="first-des-reverse"
        heading="Paris, France"
        text="Paris is often called The City of Light and is one of the most visited cities in the world. With landmarks like the Eiffel Tower, the Louvre Museum, and Notre-Dame Cathedral, Paris blends history, art, and romance. Walking along the Seine River or enjoying a café on the streets makes the experience unforgettable"
        img1="https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZyYW5jZXxlbnwwfHwwfHx8MA%3D%3D"
        img2="https://plus.unsplash.com/premium_photo-1661962288202-9f04aed88875?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
    </div>
  );
}

export default Destination;
