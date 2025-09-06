// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const Order = require('../Models/orderModel');
const User = require('../Models/userModel'); // To validate buyer existence

// Create a new order
router.post('/add', async (req, res) => {
  try {
    const { buyerId, product, quantity, total,address } = req.body;

    const buyer = await User.findById(buyerId);
    if (!buyer) return res.status(404).json({ message: 'Buyer not found' });

    const newOrder = new Order({
      buyer: buyerId,
      product,
      quantity,
      total,
      address
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all orders with buyer details
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().populate('buyer', 'name email');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:buyerId', async (req, res) => {
  try {
    const buyerId = req.params.buyerId;  // Get buyerId from URL parameters
    const orders = await Order.find({ buyer: buyerId }).populate('buyer', 'name email');  // Filter orders by buyerId
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete an order
router.delete('/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
