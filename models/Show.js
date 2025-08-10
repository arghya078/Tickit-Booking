const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
  theater: { type: mongoose.Schema.Types.ObjectId, ref: "Theater", required: true },
  movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
  screenNumber: { type: Number, required: true },
  showTime: { type: Date, required: true },
  totalSeats: { type: Number, required: true },
  availableSeats: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Show", showSchema);
