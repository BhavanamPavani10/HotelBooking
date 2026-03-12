import React, { useState, useEffect } from 'react';
import './Home.css';
import Book from './Book';

const sliderImages = [
  '/images/slider1.jpg',
  '/images/slider2.jpg',
  '/images/slider3.jpg'
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBook, setShowBook] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${sliderImages[currentIndex]})` }}
      >
        <div className="hero-content">
          <h1>Enjoy Your Dream Time with Luxury Experience</h1>
          <p>Luxury Hotel & Restaurant</p>
          <button className="book-btn" onClick={() => setShowBook(true)}>Book Now</button>
        </div>
      </section>

      {showBook && <Book onClose={() => setShowBook(false)} />}
    </div>
  );
};

export default Home;
