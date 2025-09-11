
require('dotenv').config();
const express = require('express');
const app = express();

// Log obligatorio del primer reto
console.log("Hello World");

// Servir el archivo HTML en la ruta raíz
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

module.exports = app;





























 module.exports = app;
