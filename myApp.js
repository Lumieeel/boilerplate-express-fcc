require('dotenv').config();
let express = require('express');
let app = express();

// Ruta raíz que responde "Hello Express"
app.get("/", function(req, res) {
  res.send("Hello Express");
});

module.exports = app;



































 module.exports = app;
