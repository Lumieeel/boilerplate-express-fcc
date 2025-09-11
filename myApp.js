

require('dotenv').config();
const express = require('express');
const app = express();

// Log obligatorio del primer reto
console.log("Hello World");

// Montar /public como directorio de archivos estáticos
app.use("/public", express.static(__dirname + "/public"));

// Servir el archivo HTML en la ruta raíz
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// Servir JSON en la ruta /json
app.get("/json", (req, res) => {
  res.json({ message: "Hello json" });
});

module.exports = app;







