// routes/adminSettings.js
const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
// const Admin = require('../models/Admin');
// GET current admin settings (by ID or token-based)
router.get('/:id', async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id).select('-password');
    res.json(admin);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// UPDATE admin profile/settings
router.put('/:id', async (req, res) => {
  try {
    const { name, email, preferences, systemSettings } = req.body;
    const updatedAdmin = await Admin.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        preferences,
        systemSettings
      },
      { new: true }
    ).select('-password');
    res.json(updatedAdmin);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});
// post route
router.post('/', async (req, res) => {
    
  
    try {
      // Check for existing admin
    //   const existingAdmin = await Admin.findOne({ email });
    //   if (existingAdmin) {
    //     return res.status(400).json({ error: 'Admin with this email already exists.' });
    //   }
  
      const newAdmin = new Admin(req.body);
        await newAdmin.save();
       
      res.status(201).json({ message: 'Admin registered successfully', adminId: newAdmin._id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error while registering admin' });
    }
  });
  
  router.post('/login', async (req, res) => {
    const { email, password } = req.body;
  
    try {
      // Check if the admin exists in the database
      const admin = await Admin.findOne({ email });
  
      if (!admin) {
        return res.status(400).json({ message: 'Admin not found' });
      }
  
      // Compare the password
     
      if (password !== admin.password) {
        // return res.status(400).json({ message: 'Invalid credentials' });
        return res.status(200).json({message: admin.password});
      }
  
      // Generate JWT token
      const token = jwt.sign({ adminId: admin._id }, "your_jwt_secret_key", { expiresIn: '1h' });
  
      // Send the response with the token
      res.status(200).json({ 
        token, 
        adminId: admin._id,
        message: "Login successful",
        rl: "admin",
        name:admin.name,
       
        
        });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });

  // password changed
  router.put('/:id/password', async (req, res) => {
    try {
      const { oldPassword, newPassword } = req.body;
      const admin = await Admin.findById(req.params.id);
  
      if (!admin) return res.status(404).json({ message: 'Admin not found' });
      if (admin.password !== oldPassword) return res.status(400).json({ message: 'Old password incorrect' });
  
      admin.password = newPassword;
      await admin.save();
  
      res.json({ message: 'Password changed successfully' });
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  });
module.exports = router;
