const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  role: { type: String, enum: ['farmer', 'buyer'], default: 'farmer' },
}, { timestamps: true });

// Define Farmer schema
const farmerSchema = userSchema.clone();
farmerSchema.add({
  crops: [String],  // Specific to farmers
});

// Define Buyer schema
const buyerSchema = userSchema.clone();
buyerSchema.add({
  purchaseHistory: [String],  // Specific to buyers
});

const Farmer = mongoose.model('Farmer', farmerSchema);
const Buyer = mongoose.model('Buyer', buyerSchema);

const User = mongoose.model('User', userSchema);
module.exports= User;
