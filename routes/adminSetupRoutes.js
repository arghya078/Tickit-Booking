// routes/adminSetupRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Role = require('../models/Role');

router.post('/make-admin/:userId', async (req, res) => {
  try {
    let adminRole = await Role.findOne({ name: 'Admin' });
    if (!adminRole) {
      adminRole = await Role.create({ name: 'Admin' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { role: adminRole._id },
      { new: true }
    ).populate('role');

    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User promoted to Admin', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
