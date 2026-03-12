import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './Components/Home';
import About from './Components/About';
import Category from './Components/Category';
import Rooms from './Components/Rooms';
import Testimonials from './Components/Testimonials';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Book from './Components/Book';
import Blogs from './Components/Blogs';
import AuthModal from './Components/AuthModal';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [username, setUsername] = useState(''); // Track the logged-in username

  const handleLoginSuccess = (name) => {
    setUsername(name); // Set the username after login
    setShowAuthModal(false); // Close the auth modal
  };

  return (
    <Router>
      <Navbar onLoginClick={() => setShowAuthModal(true)} username={username} /> {/* Pass username to Navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/category" element={<Category />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/book" element={<Book />} />
      </Routes>
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} onLoginSuccess={handleLoginSuccess} />} {/* Pass handleLoginSuccess to AuthModal */}
      <Footer />
    </Router>
  );
}

export default App;
