const express = require('express');
const mongoose = require('mongoose');
const userRouter = require('./Routes/userRoutes');
const productRoutes = require('./Routes/products');
const adminSettingsRoute = require('./Routes/adminSettings');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());



// Routes
app.use('/api/users', userRouter);
// for products
app.use('/api/products', productRoutes);

// order apis
const orderRoutes = require('./Routes/orderRoutes');
app.use('/api/orders', orderRoutes);

// reports
const reportRoutes = require('./Routes/reportRoutes');
app.use('/api/reports', reportRoutes);

// announcement
app.use('/api/announcements', require('./Routes/announcement'));
// admin route
// admin api
app.use('/api/admin', adminSettingsRoute);
// stats
app.use('/api/dashboard', require('./Routes/dashboard'));
// Connect to DB and start server
mongoose.connect('mongodb://localhost:27017/ODMAFF')
  .then(() => {
    app.listen(5000, () => console.log('Server running on port 5000'));
  })
  .catch(err => console.error('DB connection error:', err));
