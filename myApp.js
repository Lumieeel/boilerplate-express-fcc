require('dotenv').config();
let express = require('express');
let app = express();

// Ruta JSON con variable de entorno
app.get("/json", (req, res) => {
  let response = { "message": "Hello json" };
  if (process.env.MESSAGE_STYLE === "uppercase") {
    response.message = response.message.toUpperCase();
  }
  res.json(response);
});

module.exports = app;






