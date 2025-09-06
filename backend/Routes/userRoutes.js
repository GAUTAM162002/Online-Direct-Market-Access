const express = require('express');
const User = require('../Models/userModel');

const router = express.Router();

// POST /api/users/signup
router.post('/signup', async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  if (!name || !email || !password || !phone || !address) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists with this email.' });
    }

    const newUser = new User({ name, email, password, phone, address, status: 'pending' });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login
router.post('/login', async(req, res) => {
  try {
    const { email, password } = req.body;
    const u = await User.findOne({ email, password });
    if (!u) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ userId: u._id, message: 'Login successful' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get by only id
router.get('/:id', async (req, res) => {
  try {
    const userId = req.params.id;  // Get userId from URL parameters
    
    // Use findById to retrieve the specific user by userId
    const user = await User.findById(userId).select('name email phone address status'); // Selecting specific fields

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Return the user data
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Update user status (approve/block)
router.put('/:id/status', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update user profile
// Update user profile
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Delete user
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// change the password
// Change user password
router.put('/:id/password', async (req, res) => {
  try {
    const { current, newPassword } = req.body;

    // Find the user by ID
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    // Compare current password with the stored password
    if (current === user.password) {  // Direct comparison for plain-text passwords
      user.password = newPassword;  // Update the password
      await user.save();  // Save the updated user document
      res.json({ message: 'Password changed successfully' });
    } else {
      res.status(400).json({ message: 'Current password is incorrect' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// farmer and buyer

module.exports = router;
