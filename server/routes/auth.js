const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = require('../models/Admin');
const Agent = require('../models/Agent');
const Tourist = require('../models/Tourist');

// Register (role: admin|agent|tourist)
router.post('/register', async (req, res) => {
  try {
    const { role, email, password, name, id, contactInfo } = req.body;
    if (!role || !email || !password) return res.status(400).json({ msg: 'Missing required' });

    const hashed = await bcrypt.hash(password, 10);
    let doc;
    if (role === 'admin') {
      doc = new Admin({ email, password: hashed });
    } else if (role === 'agent') {
      doc = new Agent({ agentId: id || Date.now(), agentName: name || email, email, password: hashed, contactInfo });
    } else {
      doc = new Tourist({ touristId: id || Date.now(), touristName: name || email, email, password: hashed, contactInfo });
    }
    await doc.save();
    const payload = { id: doc._id, role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { role, email, password } = req.body;
    if (!role || !email || !password) return res.status(400).json({ msg: 'Missing required' });

    const Model = role === 'admin' ? Admin : role === 'agent' ? Agent : Tourist;
    const user = await Model.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const payload = { id: user._id, role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, role, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
