const express = require('express');
const router = express.Router();
const Announcement = require('../Models/Announcement');

// Get all
router.get('/', async (req, res) => {
  const announcements = await Announcement.find().sort({ createdAt: -1 });
  res.json(announcements);
});

// Create
router.post('/', async (req, res) => {
  const newAnn = new Announcement(req.body);
  const saved = await newAnn.save();
  res.status(201).json(saved);
});

// Update
router.put('/:id', async (req, res) => {
  const updated = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete
router.delete('/:id', async (req, res) => {
  await Announcement.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
