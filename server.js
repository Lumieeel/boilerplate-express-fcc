require('dotenv').config();
let express = require('express');
let app = require('./myApp');  // importa tu app desde myApp.js

let port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Node.js listening on port ${port}`);
});
