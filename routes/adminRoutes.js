const express = require('express');
const router = express.Router();
const { addMovie, addTheater, createShow } = require('../controllers/adminController');
const { requireAuth, requireVerified } = require('../middlewares/authMiddleware');
const requireAdmin = require('../middlewares/adminMiddleware'); 
router.post('/movies', requireAuth, requireVerified, requireAdmin, addMovie);
router.post('/theaters', requireAuth, requireVerified, requireAdmin, addTheater);
router.post('/shows', requireAuth, requireVerified, requireAdmin, createShow);

module.exports = router;

