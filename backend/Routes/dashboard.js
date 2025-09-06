const express = require('express');
const router = express.Router();
const Farmer = require('../Models/userModel');
const Buyer = require('../Models/userModel');
const Product = require('../Models/Product');
const Announcement = require('../Models/Announcement');
const Order = require('../Models/orderModel');

router.get('/stats', async (req, res) => {
  try {
    const [farmers, buyers, products, announcements, orders] = await Promise.all([
      Farmer.countDocuments(),
      Buyer.countDocuments(),
      Product.countDocuments(),
      Announcement.countDocuments(),
      Order.find()
    ]);

    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    res.json({
      farmers,
      buyers,
      products,
      announcements,
      orders: orders.length,
      revenue: totalRevenue.toFixed(2)
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

module.exports = router;
