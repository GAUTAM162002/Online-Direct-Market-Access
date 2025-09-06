const express = require('express');
const router = express.Router();
const User = require('../Models/userModel'); // Buyer and Farmer assumed to be User with roles
const Order = require('../Models/orderModel');
const Product = require('../Models/Product');

// GET /api/reports/summary
router.get('/summary', async (req, res) => {
  try {
    const totalFarmers = await User.countDocuments({ role: 'farmer' });
    const totalBuyers = await User.countDocuments({ role: 'buyer' });
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);
    const revenue = totalRevenue[0]?.total || 0;

    // Aggregated product sales
    const productsSold = await Order.aggregate([
      {
        $group: {
          _id: "$product",
          quantity: { $sum: "$quantity" }
        }
      }
    ]);

    res.json({
      totalFarmers,
      totalBuyers,
      totalOrders,
      totalRevenue: revenue,
      productsSold
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch report data' });
  }
});

module.exports = router;
