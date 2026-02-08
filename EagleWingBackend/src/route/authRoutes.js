const express=require("express")
const {protect}=require('../middleware/authMiddleware')
const router=express.Router();

const authController=require("../controller/authController")

router.post("/register",authController.register);
router.post("/login", authController.login);

module.exports=router;