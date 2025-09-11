require('dotenv').config();
let express = require('express');
let app = express();

// Este es obligatorio para que FCC valide
let bGround = require('fcc-express-bground');
bGround(app);

console.log("Hello World"); // FCC busca exactamente este log

module.exports = app;
