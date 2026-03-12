import React from "react";
import "./Category.css";

const Category = () => {
  const categories = [
    {
      title: "Basic Facilities",
      desc: "Reception/Front Desk, Room Services, Housekeeping, Wi–Fi & Parking",
      img: "/images/facility1.jpg", // Replace with your image path
    },
    {
      title: "Room Amenities",
      desc: "Comfortable Bedding, Bed Room and AC, TV and Bar",
      img: "/images/facility2.jpg",
    },
    {
      title: "Dining Options",
      desc: "Restaurant/Café, Bar & Lounge, Café & Canteen, Room Service",
      img: "/images/facility3.jpg",
    },
    {
      title: "Special Features",
      desc: "Custom Rooms, Cricket Ground, Gym",
      img: "/images/facility4.jpg",
    },
  ];

  return (
    <div className="category-section">
      <h2 className="category-title">Our Best Services</h2>
      <p className="category-subtitle">We Promise you that your stay at our hotel will give a warm welcome, spotless rooms, and friendly service to make your stay truly enjoyable! </p>
      <div className="category-grid">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <img src={item.img} alt={item.title} className="category-image" />
            <h3 className="category-heading">{item.title}</h3>
            <p className="category-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
