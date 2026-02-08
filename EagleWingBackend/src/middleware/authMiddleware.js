const jwt =require("jsonwebtoken")
const User=require("../model/users.model")

const protect=async (req,res,next)=>
{

    try{
        let token;
        //get token from auth header
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer"))
        {
            token=req.headers.authorization.split(" ")[1];
        }
        if(!token)
        {
            return res.status(401).json({success:false,message:"Not authorized, token missing"});
        }
    //verify token
    const decoded=jwt.verify(token,process.env.jwt_secret);

    //get user
    req.user=await User.findById(decoded.id).select("-password");

    if(!req.user)
    {
        return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }
    next();
}
catch (error) {
    res.status(401).json({
      success: false,
      message: "Not authorized",
      error: error.message
    });
  }
};

// Admin-only middleware
const adminOnly = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: "Not authorized" 
      });
    }

    if (req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: "Access denied. Admin privileges required." 
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Authorization error",
      error: error.message
    });
  }
};

module.exports={ protect, adminOnly };