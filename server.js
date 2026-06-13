require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Debug: check env variable
console.log('MONGO_URI =', process.env.MONGO_URI);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB se connection ho gaya! Database: restaurantDB');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection fail hua:', err.message);
  });

// Routes
try {
  const apiRoutes = require('./routes/api');
  app.use('/api', apiRoutes);
} catch (err) {
  console.log('⚠️ Routes load nahi hue:', err.message);
}

// Home Route
app.get('/', (req, res) => {
  res.send('Restaurant App Server Running 🚀');
});

// Server Start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server chal raha hai: http://localhost:${PORT}`);
});