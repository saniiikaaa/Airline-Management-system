const Booking = require("../model/bookings.model.js");
const Flight = require("../model/flight.model.js");

const createBooking = async (req, res, next) => {
  try {
    const {
      flightId: bodyFlightId,
      flight: bodyFlight,
      seatNumber: bodySeatNumber,
      seat: bodySeat,
      passengers,
      totalPrice: bodyTotalPrice,
      price: bodyPrice
    } = req.body;

    const flightId = bodyFlightId || bodyFlight;
    const seatNumber = bodySeatNumber || bodySeat;
    const totalPrice = bodyTotalPrice || bodyPrice;

    if (!flightId || !seatNumber || !totalPrice) {
      return res.status(400).json({
        success: false,
        message: "Missing required booking fields"
      });
    }

    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({
        success: false,
        message: "Flight not found"
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      flight: flightId,
      seatNumber,
      passengers,
      totalPrice
    });

    // Populate flight info before sending response
    const populatedBooking = await Booking.findById(booking._id).populate('flight');

    res.status(201).json({
      success: true,
      data: populatedBooking,
      booking: populatedBooking,
      _id: populatedBooking._id
    });
  } catch (error) {
    next(error);
  }
};


const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("flight");

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Cancel booking
 * @route  PUT /api/bookings/:id/cancel
 * @access Private
 */
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access"
      });
    }

    booking.status = "CANCELLED";
    await booking.save();

    res.json({
      success: true,
      message: "Booking cancelled successfully"
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get all bookings (Admin only)
 * @route  GET /api/bookings/all
 * @access Private/Admin
 */
const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("flight", "flightNumber source destination");

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

  module.exports = {
    createBooking,
    getMyBookings,
    cancelBooking,
    getAllBookings
  };
