// utils/decrypt.js
const CryptoJS = require('crypto-js');

const SECRET_KEY = 'royalx-secret-123';

function decrypt(text) {
  const bytes = CryptoJS.AES.decrypt(text, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}

module.exports = decrypt;
