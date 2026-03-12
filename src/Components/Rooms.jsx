import React, { useState } from 'react';
import './Rooms.css';
import Pay from './Pay';

const roomData = [
  {
    title: 'Premium King Room',
    price: 10000,
    size: '30 ft',
    capacity: 'Max person 3',
    bed: 'King Beds',
    services: 'Wifi, Television, Bathroom,...',
    image: '/images/room1.jpg',
  },
  {
    title: 'Deluxe Room',
    price: 8000,
    size: '30 ft',
    capacity: 'Max person 5',
    bed: 'King Beds',
    services: 'Wifi, Television, Bathroom,...',
    image: '/images/room2.jpg',
  },
  {
    title: 'Double Room',
    price: 5000,
    size: '30 ft',
    capacity: 'Max person 2',
    bed: 'King Beds',
    services: 'Wifi, Television, Bathroom,...',
    image: '/images/room3.jpg',
  },
  {
    title: 'Single Room',
    price: 4000,
    size: '30 ft',
    capacity: 'Max person 1',
    bed: 'King Beds',
    services: 'Wifi, Television, Bathroom,...',
    image: '/images/room4.jpg',
  },
  {
    title: 'Family Suit Room',
    price: 4000,
    size: '30 ft',
    capacity: 'Max person 5',
    bed: 'King Beds',
    services: 'Wifi, Television, Bathroom,...',
    image: '/images/room5.jpg',
  },
  {
    title: 'Single suit',
    price: 4000,
    size: '30 ft',
    capacity: 'Max person 1',
    bed: 'King Beds',
    services: 'Wifi, Television, Bathroom,...',
    image: '/images/room6.jpg',
  },
];

function Rooms() {
  const [showPay, setShowPay] = useState(false);

  const handleBookNow = () => {
    setShowPay(true);
  };

  return (
    <div className="rooms-section">
      <h2>Our Rooms</h2>
      <div className="rooms-container">
        {roomData.map((room, index) => (
          <div className="room-card" key={index}>
            <img src={room.image} alt={room.title} />
            <div className="room-info">
              <h3>{room.title}</h3>
              <p className="price">
                <span className="amount">Rs.{room.price}</span>
                <span className="unit">/Per night</span>
              </p>
              <p><strong>Size:</strong> {room.size}</p>
              <p><strong>Capacity:</strong> {room.capacity}</p>
              <p><strong>Bed:</strong> {room.bed}</p>
              <p><strong>Services:</strong> {room.services}</p>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button className="booknow-btn" onClick={handleBookNow}>Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showPay && <Pay onClose={() => setShowPay(false)} />}
    </div>
  );
}

export default Rooms;
