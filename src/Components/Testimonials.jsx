import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState({
    sarah: false,
    john: false,
    amrita: false,
    newClient: false,
  });

  const toggleVisibility = (client) => {
    setIsVisible((prevState) => ({
      ...prevState,
      [client]: !prevState[client],
    }));
  };

  return (
    <div className="testimonial-container">
      <h2>What Our Clients Say</h2>
      <div className="testimonial-grid">
        <div className="testimonial-item">
          <img src="/images/sarah.jpg" alt="Sarah" />
          <h3>Sarah</h3>
          <p>Sales</p>
          <p>
            {isVisible.sarah
              ? "The hotel exceeded my expectations. The staff was friendly, the rooms were clean, and the food was amazing. I would definitely return!"
              : "A wonderful experience!"}
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleVisibility('sarah'); }}>
            {isVisible.sarah ? "Read Less" : "Read More"}
          </a>
        </div>

        <div className="testimonial-item">
          <img src="/images/john.jpg" alt="John Doe" />
          <h3>John Doe</h3>
          <p>Manager</p>
          <p>
            {isVisible.john
              ? "I stayed at this hotel for a conference. The facilities were top-notch, and the atmosphere was professional. Highly recommended!"
              : "Great conference experience!"}
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleVisibility('john'); }}>
            {isVisible.john ? "Read Less" : "Read More"}
          </a>
        </div>

        <div className="testimonial-item">
          <img src="/images/amrita.jpg" alt="Amrita" />
          <h3>Amrita</h3>
          <p>Manager</p>
          <p>
            {isVisible.amrita
              ? "The location was perfect, with everything I needed nearby. The rooms were very comfortable, and the staff was welcoming."
              : "Great location and comfort!"}
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleVisibility('amrita'); }}>
            {isVisible.amrita ? "Read Less" : "Read More"}
          </a>
        </div>

        <div className="testimonial-item">
          <img src="/images/newclient.jpg" alt="New Client" />
          <h3>New Client</h3>
          <p>New Role</p>
          <p>
            {isVisible.newClient
              ? "As a first-time guest, I was blown away by the level of service. The attention to detail was impressive."
              : "Impressive first experience!"}
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleVisibility('newClient'); }}>
            {isVisible.newClient ? "Read Less" : "Read More"}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
