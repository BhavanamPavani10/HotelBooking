import React from 'react';
import './Blogs.css';

const Blog = () => {
  return (
    <div className="blog-container">
      <h1 className="blog-title">RoyalX Hotel Blogs</h1>

      <div className="blog-post1">
        <h2>🌇 Experience Luxury Like Never Before at RoyalX</h2>
        <img src="/images/luxury.png" alt="Luxury Hotel" />
        <p>
          At RoyalX Hotel, we redefine the meaning of luxury and comfort. Located in the heart of Mumbai,
          our suites are designed for maximum relaxation and elegance. Whether you're here for business or
          leisure, our hospitality ensures your stay is nothing short of extraordinary.
        </p>
      </div>

      <div className="blog-post2">
        <h2>🍽️ Culinary Delights: A Gastronomic Journey Awaits</h2>
        <img src="/images/restaurant.png" alt="Fine Dining" />
        <p>
          Indulge in an unforgettable dining experience at our in-house multi-cuisine restaurant. From
          traditional Indian flavors to global specialties, our chefs use fresh, locally sourced
          ingredients to prepare every dish with finesse and flavor.
        </p>
      </div>

      <div className="blog-post3">
        <h2>🛏️ Why Guests Love Staying at RoyalX</h2>
        <img src="/images/roomservice.png" alt="Hotel Room" />
        <p>
          With 24/7 room service, premium bedding, and a staff trained for excellence, RoyalX ensures each
          guest feels at home. Our reviews consistently highlight our commitment to cleanliness, service,
          and a warm, welcoming environment.
        </p>
      </div>

      <div className="blog-post4">
        <h2>🎉 Hosting Events with Style & Sophistication</h2>
        <img src="/images/eventhall.png" alt="Event Hall" />
        <p>
          Planning a wedding, conference, or private gathering? Our banquet halls are equipped with
          state-of-the-art facilities and an expert event team to make your occasion truly special. Let us
          help you craft unforgettable memories.
        </p>
      </div>
    </div>
  );
};

export default Blog;
