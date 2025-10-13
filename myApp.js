// myApp.js
require('dotenv').config(); // carga .env en desarrollo (no hace daño en producción)
const express = require('express');
const app = express();

// Logger root-level
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${req.ip}`);
  next();
});

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/json', (req, res) => {
  let message = 'Hello json';
  // Si MESSAGE_STYLE === 'uppercase' (case-insensitive), respondemos en mayúsculas
  if (process.env.MESSAGE_STYLE && process.env.MESSAGE_STYLE.toLowerCase() === 'uppercase') {
    message = message.toUpperCase();
  }
  res.json({ message });
});

module.exports = app;
