
// middlewares/adminMiddleware.js
const Role = require('../models/Role');
const User = require('../models/User');

module.exports = async function (req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const user = await User.findById(req.user.id).populate('role');
    if (!user || !user.role || user.role.name !== 'Admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    next();
  } catch (err) {
    console.error('adminMiddleware error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
