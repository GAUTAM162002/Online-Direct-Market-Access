const express = require('express');
const { Farmer, Buyer } = require('./models');
const router = express.Router();

// Get all buyers (or farmers if needed)
router.get('/buyers', async (req, res) => {
  try {
    const buyers = await Buyer.find();
    res.json(buyers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all farmers
router.get('/farmers', async (req, res) => {
  try {
    const farmers = await Farmer.find();
    res.json(farmers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// You can add other CRUD routes (create, update, delete) for both farmers and buyers as needed
