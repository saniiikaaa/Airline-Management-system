const Flight=require("../model/flight.model")

// Create flight (Admin only)
exports.createFlight=async (req,res)=>
{
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, message: "Not authorized" });
      }

      // Validate required fields
      const { flightNumber, airline, source, destination } = req.body;
      if (!flightNumber || !airline || !source || !destination) {
        return res.status(400).json({
          success: false,
          message: "Please provide all required fields: flightNumber, airline, source, destination"
        });
      }

      const flight = await Flight.create({
        ...req.body,
        createdBy: req.user._id
      });

      res.status(201).json({
        success: true,
        message: "Flight created successfully",
        data: flight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

// Get all flights (Public)
exports.getAllFlights = async (req, res) => {
  try {
    const flights = await Flight.find()
      .populate("createdBy", "username email role");

    res.status(200).json({
      success: true,
      count: flights.length,
      data: flights
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get flight by ID (Public)
exports.getFlightById = async (req, res) => {
  try {
    const { id } = req.params;
    const flight = await Flight.findById(id)
      .populate("createdBy", "username email");

    if (!flight) {
      return res.status(404).json({
        success: false,
        message: "Flight not found"
      });
    }

    res.status(200).json({
      success: true,
      data: flight
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update flight (Admin only)
exports.updateFlight = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Flight ID is required"
      });
    }

    const flight = await Flight.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!flight) {
      return res.status(404).json({
        success: false,
        message: "Flight not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Flight updated successfully",
      data: flight
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete flight (Admin only)
exports.deleteFlight = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Flight ID is required"
      });
    }

    const flight = await Flight.findById(id);

    if (!flight) {
      return res.status(404).json({
        success: false,
        message: "Flight not found"
      });
    }

    await flight.deleteOne();

    res.status(200).json({
      success: true,
      message: "Flight deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};