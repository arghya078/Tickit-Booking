const Movie = require("../models/Movie");
const Theater = require("../models/Theater");
const Show = require("../models/Show");

// Add a movie
const addMovie = async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json({ message: "Movie added successfully", movie });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add a theater
const addTheater = async (req, res) => {
  try {
    const theater = new Theater(req.body);
    await theater.save();
    res.status(201).json({ message: "Theater added successfully", theater });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a show
const createShow = async (req, res) => {
  try {
    const { theaterId, movieId, screenNumber, showTime, totalSeats } = req.body;

    const show = new Show({
      theater: theaterId,
      movie: movieId,
      screenNumber,
      showTime,
      totalSeats,
      availableSeats: totalSeats
    });

    await show.save();
    res.status(201).json({ message: "Show created successfully", show });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addMovie,
  addTheater,
  createShow
};
