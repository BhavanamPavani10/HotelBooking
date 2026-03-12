// // File: src/Components/Pay.jsx
// import React from 'react';
// import './Pay.css';
// const Pay = ({ onClose }) => {
//   return (
//     <div className="pay-modal-overlay">
//       <div className="pay-modal">
//         <h2>Payment Method</h2>
//         <form>
//           <label>Name on Card</label>
//           <input type="text" placeholder="Enter your fullname" required />

//           <label>Card Number</label>
//           <input type="text" placeholder="XXXX-XXXX-XXXX-XXXX" required />

//           <label>Expiry</label>
//           <input type="text" placeholder="MM/YY" required />

//           <label>CVV</label>
//           <input type="password" placeholder="Enter your password" required />

//           <button type="submit">Pay Now</button>
//         </form>
//         <button className="close-btn" onClick={onClose}>×</button>
//       </div>
//     </div>
//   );
// };

// export default Pay;







import React, { useState } from 'react';
import './Pay.css';
import axios from 'axios';

const Pay = ({ onClose }) => {
  const [form, setForm] = useState({
    nameOnCard: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:56571/api/payments', form);
      alert('Payment successful, Your room has been booked!');
      onClose();
    } catch (error) {
      alert('Payment failed.');
    }
  };

  return (
    <div className="pay-modal-overlay">
      <div className="pay-modal">
        <h2>Payment Method</h2>
        <form onSubmit={handleSubmit}>
          <label>Name on Card</label>
          <input name="nameOnCard" type="text" onChange={handleChange} required />

          <label>Card Number</label>
          <input name="cardNumber" type="text" onChange={handleChange} required />

          <label>Expiry</label>
          <input name="expiry" type="text" onChange={handleChange} required />

          <label>CVV</label>
          <input name="cvv" type="password" onChange={handleChange} required />

          <button type="submit">Pay Now</button>
        </form>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  );
};

export default Pay;
