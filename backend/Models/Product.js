const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String }, // e.g., 'Fruits', 'Vegetables'
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  unit: { type: String, default: 'Kg' }, // e.g., 'Kg', 'Quintal'
  quantity: { type: Number, default: 1 }, // Available stock
  imageUrl: { type: String, default: '' },
  addedBy:{type:String,default:'admin'},
  status: { type: String, enum: ['Active', 'Blocked'], default: 'Active' },
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
