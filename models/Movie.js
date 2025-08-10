const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  name: { type: String, required: true },
  genre: { type: String, required: true },
  language: { type: String, required: true },
  duration: { type: Number, required: true }, // in minutes
  cast: { type: [String], default: [] },
  director: { type: String },
  releaseDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Movie", movieSchema);
