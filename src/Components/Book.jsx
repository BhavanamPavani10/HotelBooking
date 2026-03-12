import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Book.css';

const Book = ({ onClose }) => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 0,
    children: 0,
    rooms: 0,
  });
  const [responseMessage, setResponseMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData({ ...bookingData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResponseMessage('');
    setIsError(false);

    // Validate the form data (basic validation)
    if (!bookingData.checkIn || !bookingData.checkOut) {
      setResponseMessage('Please select check-in and check-out dates.');
      setIsError(true);
      return;
    }

    if (parseInt(bookingData.adults) <= 0 && parseInt(bookingData.children) <= 0) {
      setResponseMessage('At least one adult or child is required.');
      setIsError(true);
      return;
    }

    if (parseInt(bookingData.rooms) <= 0) {
      setResponseMessage('At least one room is required.');
      setIsError(true);
      return;
    }

    // Redirect to Rooms page with booking data
    navigate('/rooms', { state: { bookingData } });
    onClose(); // Close the popup
  };

  return (
    <div
      className="book-backdrop"
      style={{ backgroundImage: 'url(/images/bookbj.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="book-wrapper">
        <span className="close-icon" onClick={onClose}>×</span>
        <div className="book-container">
          <h2>Book Your Stay</h2>
          <form onSubmit={handleSubmit}>
            <label>Check-in</label>
            <input
              type="date"
              name="checkIn"
              value={bookingData.checkIn}
              onChange={handleInputChange}
              required
            />

            <label>Check-out</label>
            <input
              type="date"
              name="checkOut"
              value={bookingData.checkOut}
              onChange={handleInputChange}
              required
            />

            <label>Adults</label>
            <input
              type="number"
              name="adults"
              min="0"
              value={bookingData.adults}
              onChange={handleInputChange}
              required
            />

            <label>Children</label>
            <input
              type="number"
              name="children"
              min="0"
              value={bookingData.children}
              onChange={handleInputChange}
              required
            />

            <label>Rooms</label>
            <input
              type="number"
              name="rooms"
              min="0"
              value={bookingData.rooms}
              onChange={handleInputChange}
              required
            />

            <button type="submit" className="check-btn">
              🔍 Check Availability
            </button>

            {responseMessage && (
              <p className={`mt-4 text-center ${isError ? 'text-red-500' : 'text-green-500'}`}>
                {responseMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Book;