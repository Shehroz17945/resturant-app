const express = require('express');
const router = express.Router();
const Reservation = require('../models/reservation');

// POST - Nai reservation save karo
router.post('/reservation', async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();
    res.status(201).json({ success: true, message: 'Table book ho gaya!', data: reservation });
  } catch (err) {
    res.status(400).json({ success: false, message: 'Kuch masla hua: ' + err.message });
  }
});

// GET - Saari reservations dekho
router.get('/reservations', async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: reservations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;