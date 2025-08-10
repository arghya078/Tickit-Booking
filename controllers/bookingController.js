const Booking = require('../models/Booking');
const Theater = require('../models/Theater');

// Book tickets
exports.bookTickets = async (req, res) => {
    try {
        const { theaterId, screenNumber, movieId, seats } = req.body;
        const userId = req.user.id;

        const theater = await Theater.findById(theaterId);
        if (!theater) return res.status(404).json({ message: "Theater not found" });

        const screen = theater.screens.find(s => s.screenNumber === screenNumber && s.movie.toString() === movieId);
        if (!screen) return res.status(404).json({ message: "Screen or movie not found in theater" });

        // Check seat availability
        const alreadyBookedSeats = [];
        screen.showTimings.forEach(show => {
            seats.forEach(seat => {
                if (show.bookedSeats.includes(seat)) {
                    alreadyBookedSeats.push(seat);
                }
            });
        });

        if (alreadyBookedSeats.length > 0) {
            return res.status(400).json({ message: "Some seats are already booked", seats: alreadyBookedSeats });
        }

        // Mark seats as booked
        screen.showTimings.forEach(show => {
            show.bookedSeats.push(...seats);
        });

        await theater.save();

        const booking = new Booking({ user: userId, theater: theaterId, movie: movieId, seats });
        await booking.save();

        res.status(201).json({ message: "Booking successful", booking });
    } catch (error) {
        res.status(500).json({ message: "Error booking tickets", error });
    }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: "Booking not found" });

        await Booking.findByIdAndDelete(req.params.id);
        res.json({ message: "Booking cancelled successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error cancelling booking", error });
    }
};

// View booking history
exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('movie theater');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: "Error fetching bookings", error });
    }
};
