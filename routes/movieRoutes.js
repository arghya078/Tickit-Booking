const express = require('express');
const router = express.Router();
const { getMovies, getMovieById } = require('../controllers/movieController');

// List movies
router.get('/', getMovies);

// Movie details
router.get('/:id', getMovieById);

module.exports = router;
