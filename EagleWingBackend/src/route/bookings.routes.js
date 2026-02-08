const express=require("express")
const router=express.Router();
const bookingsController=require("../controller/bookings.controller")
const { protect } = require("../middleware/authMiddleware")

router.post("/create", protect, bookingsController.createBooking);
router.get("/", protect, bookingsController.getMyBookings);
router.get("/all", protect, bookingsController.getAllBookings); // Admin endpoint
router.put("/:id/cancel", protect, bookingsController.cancelBooking);


module.exports=router;