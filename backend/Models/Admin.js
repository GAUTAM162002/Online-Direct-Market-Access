// models/Admin.js
const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  preferences: {
    language: { type: String, default: 'English' },
    notifications: { type: Boolean, default: true }
  },
  systemSettings: {
    maintenanceMode: { type: Boolean, default: false },
    allowRegistrations: { type: Boolean, default: true }
  }
});



module.exports = mongoose.model('Admin', adminSchema);
