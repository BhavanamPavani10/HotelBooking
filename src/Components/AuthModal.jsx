import React, { useState } from 'react';
import axios from 'axios';
import './AuthModal.css';
import ReCAPTCHA from 'react-google-recaptcha';
import { encrypt } from '../utils/crypto'; // Make sure this exists

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [captchaResponse, setCaptchaResponse] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaResponse) {
      alert('Please complete the CAPTCHA');
      return;
    }

    const encryptedEmail = encrypt(email);
    const encryptedPassword = encrypt(password);

    const url = isLogin
      ? 'http://localhost:50222/api/auth/login'
      : 'http://localhost:50222/api/auth/signup';

    const payload = isLogin
      ? {
          email: encryptedEmail,
          password: encryptedPassword,
          captchaResponse
        }
      : {
          username: name,
          email: encryptedEmail,
          password: encryptedPassword,
          captchaResponse
        };

    try {
      const res = await axios.post(url, payload);
      alert(res.data);
    } catch (error) {
      console.error('Error during authentication:', error);
      alert('Something went wrong!');
    }
  };

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal">
        <button className="auth-close-btn" onClick={onClose}>×</button>
        <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <ReCAPTCHA
            sitekey="6LeJJjUrAAAAAAaLbMxbodbMizPB-sp4e-OoVkdN" // Replace with your actual site key
            onChange={(value) => setCaptchaResponse(value)}
          />
          <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>
        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? ' Sign up' : ' Login'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
