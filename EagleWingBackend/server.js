const express= require("express");
const cors = require("cors");
const db=require('./src/config/db.config');
db.mongooseConnect();

let app=express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:3000", "http://127.0.0.1:5173"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.urlencoded({extended:true}));
app.use(express.json());

let authRoute=require('./src/route/authRoutes.js')
const flightRoute=require('./src/route/flight.route.js')
const bookingsRoute=require('./src/route/bookings.routes.js')
app.use('/api/v1/auth',authRoute);
app.use('/api/v1/flight',flightRoute);
app.use('/api/v1/bookings',bookingsRoute);
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});