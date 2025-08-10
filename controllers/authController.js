const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendVerificationEmail } = require('../utils/mailer');

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Missing fields' });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: 'Email already registered' });

    const token = crypto.randomBytes(32).toString('hex');

    const user = new User({
      name,
      email,
      password,
      verificationToken: token,
    });
    await user.save();

    // Use backend URL for direct testing
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:8000';
    const verificationUrl = `${backendUrl}/api/auth/verify-email?token=${token}&id=${user._id}`;

    // Always log for dev
    console.log('🔗 Verification link:', verificationUrl);

    // Optional: send via email in production
    if (process.env.NODE_ENV === 'production') {
      try {
        await sendVerificationEmail(user, verificationUrl);
      } catch (e) {
        console.warn('Email send failed:', e.message);
      }
    }

    // Include link in response for easy Postman testing
    res.status(201).json({
      message: 'User created. Use the verification link to verify the account.',
      verificationLink: verificationUrl
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Missing fields' });
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { token, id } = req.query;
    if (!token || !id) return res.status(400).json({ message: 'Invalid link' });

    const user = await User.findOne({
      _id: id,
      verificationToken: token,
      
    });
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiresAt = undefined;
    await user.save();

    return res.json({ message: 'Email verified' });
  } catch (err) {
    console.error('verifyEmail error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
