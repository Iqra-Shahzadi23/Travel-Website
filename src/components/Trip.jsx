import TripData from "./TripData";
import "./TripStyles.css";
import React from "react";

function Trip() {
  return (
    <div className="trip">
      <h1>Recent Trips </h1>
      <p>You can discover unique destinations usinf Google Map</p>
      <div className="tripCard">
        <TripData
          heading="Maldives"
          text="The Maldives is a tropical escape like no other. With crystal-clear waters, white sandy beaches, and colorful coral reefs, it’s the perfect getaway for peace, relaxation, and adventure."
          image="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFsZGl2ZXN8ZW58MHx8MHx8fDA%3D"
        />
        <TripData
          heading="Dubai, UAE"
          text="Dubai offers a mix of luxury and adventure. From visiting the Burj Khalifa to desert safaris and traditional souks, the city shows both modern wonders and cultural charm."
          image="https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
        <TripData
          heading="Swiss Alps, Switzerland"
          text="The Swiss Alps are a paradise for nature lovers. With snow-capped peaks, scenic train rides, and charming villages, it’s perfect for skiing, hiking, or simply enjoying breathtaking views."
          image="https://images.unsplash.com/photo-1594069758873-e79e9075eb7d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
      </div>
    </div>
  );
}

export default Trip;
