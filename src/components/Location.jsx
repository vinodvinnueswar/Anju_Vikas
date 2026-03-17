import React from "react";
import Hall from "../assets/images/hall2.png";
// import floralDivider from "../assets/images/floral-divider.png";

const Location = () => {

const mapLink =
"https://www.google.com/maps/place/Vijayawada";

const directionsLink =
"https://www.google.com/maps/dir/?api=1&destination=Vijayawada";

  return (
    <div className="locationSection">

      {/* Hall Image */}
      <div className="hallImageBox">
        <img src={Hall} alt="Wedding Hall" className="hallImage"/>
      </div>

      {/* Torn Paper Card */}
      <div className="locationCard">

        {/* <img src={floralDivider} className="floralDivider" alt="divider"/> */}

        <h2 className="venueTitle">Wedding Venue</h2>

        <h3 className="venueName">
          Sri Lakshmi Convention Hall
        </h3>

        <p className="venueAddress">
          MG Road, Vijayawada, Andhra Pradesh
        </p>

        <p className="venueTime">
          20 June 2026 • 10:30 AM
        </p>

        {/* Buttons */}
        <div className="mapButtons">

          <a href={mapLink} target="_blank" rel="noreferrer">
            <button className="mapBtn">
              🗺 Open Google Maps
            </button>
          </a>

          <a href={directionsLink} target="_blank" rel="noreferrer">
            <button className="directionBtn">
              🚗 Get Directions
            </button>
          </a>

        </div>

      </div>

      {/* Google Map */}
      <div className="mapContainer">

        <iframe
          title="map"
          src="https://www.google.com/maps?q=vijayawada&output=embed"
          loading="lazy"
          className="mapFrame"
        />

      </div>

    </div>
  );
};

export default Location;