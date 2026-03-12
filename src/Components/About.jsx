import React from "react";
import "./About.css";


const About = () => {
  return (
    <>
     
      <div className="about-container">
        <div className="about-left">
          <div className="about-images">
            <img
              src="/images/about-left.jpg"
              alt="Hotel Room"
              className="about-img1"
            />
            <img
              src="/images/about-right.jpg"
              alt="Hotel Room"
              className="about-img2"
            />
          </div>
        </div>

        <div className="about-right">
          <h4 className="about-subheading">The Royal Hotel</h4>
          <h2 className="about-heading">
            Where Elegance Meets <span className="highlight">Excellence</span>
          </h2>
          <p className="about-desc">
          Experience the perfect blend of luxury, comfort, and impeccable service. At The Royal Hotel, every moment is crafted to create unforgettable memories. Whether you're here for business or leisure, indulge in sophistication and warmth in every corner of your stay.
          </p>

          <div className="about-counters">
            <div className="counter-box">
              <h3>260+</h3>
              <p>Awards Wins</p>
            </div>
            <div className="counter-box">
              <h3>250k+</h3>
              <p>Visitors Visits</p>
            </div>
            <div className="counter-box">
              <h3>150k+</h3>
              <p>Events</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;


