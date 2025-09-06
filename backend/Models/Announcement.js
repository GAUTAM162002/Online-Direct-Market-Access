const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['active', 'blocked'], default: 'active' },
}, { timestamps: true });

module.exports = mongoose.model('Announcement', announcementSchema);
