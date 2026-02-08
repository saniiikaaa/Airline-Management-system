const express=require("express")
const router=express.Router();
const flightController=require("../controller/flight.controller")
const { protect, adminOnly } = require("../middleware/authMiddleware")


router.get("/", flightController.getAllFlights);
router.get("/:id", flightController.getFlightById);


router.post("/create", protect, adminOnly, flightController.createFlight);
router.put("/update/:id", protect, adminOnly, flightController.updateFlight);
router.delete("/delete/:id", protect, adminOnly, flightController.deleteFlight);

module.exports=router;