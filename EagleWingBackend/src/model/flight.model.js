const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema(
  {
    flightNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    airline: {
      type: String,
      required: true,
      trim: true
    },

    source: {
      type: String,
      required: true,
      uppercase: true
    },

    destination: {
      type: String,
      required: true,
      uppercase: true
    },

    departureTime: {
      type: Date,
      required: true
    },

    arrivalTime: {
      type: Date,
      required: true
    },

    duration: {
      type: Number, // minutes
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    seatsAvailable: {
      type: Number,
      required: true
    },

    totalSeats: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["scheduled", "delayed", "cancelled", "completed"],
      default: "scheduled"
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User" // admin who added flight
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Flight", flightSchema);
