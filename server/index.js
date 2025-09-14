require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admins');
const agentRoutes = require('./routes/agents');
const touristRoutes = require('./routes/tourists');
const packageRoutes = require('./routes/packages');
const destinationRoutes = require('./routes/destinations');
const bookingRoutes = require('./routes/bookings');
const billRoutes = require('./routes/bills');

const app = express();
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/tourists', touristRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/bills', billRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
