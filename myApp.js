// myApp.js
require('dotenv').config(); // carga .env en desarrollo si existe
const express = require('express');
const app = express();

// Logger root-level
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${req.ip}`);
  next();
});

// Ruta raíz
app.get('/', (req, res) => {
  res.send('Hello World');
});

// /json que cambia según MESSAGE_STYLE
app.get('/json', (req, res) => {
  let message = 'Hello json';
  if (process.env.MESSAGE_STYLE && process.env.MESSAGE_STYLE.toLowerCase() === 'uppercase') {
    message = message.toUpperCase();
  }
  res.json({ message });
});

module.exports = app;
