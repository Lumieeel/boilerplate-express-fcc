

require('dotenv').config();
let express = require('express');
let app = express();

// Ejemplo de ruta
app.get('/json', (req, res) => {
  let message = "Hello json";
  if (process.env.MESSAGE_STYLE === "uppercase") {
    message = message.toUpperCase();
  }
  res.json({ message });
});

console.log("Hello World");

module.exports = app;

