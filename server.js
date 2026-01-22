const express = require('express');
const path = require('path');
const connectDB = require('./config/connection');
const routes = require('./routes');
require('dotenv').config();
 
const app = express();
const PORT = process.env.PORT || 3001;
connectDB()
const cors = require('cors');
app.use(cors());
 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
 
// if we're in production, serve client/build as static assets
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
}
 
app.use(routes);
 
  app.listen(PORT, () => console.log(`🌍 Now listening on localhost:${PORT}`));