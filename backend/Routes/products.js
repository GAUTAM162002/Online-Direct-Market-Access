const express = require('express');
const router = express.Router();
const Product = require('../Models/Product');

// GET all products
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// POST new product
router.post('/', async (req, res) => {

  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// PUT update product
router.put('/:id', async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(product);
});

// DELETE product
router.delete('/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

// PATCH block/unblock
router.patch('/:id/status', async (req, res) => {
  const product = await Product.findById(req.params.id);
  product.status = product.status === 'Active' ? 'Blocked' : 'Active';
  await product.save();
  res.json(product);
});

module.exports = router;
