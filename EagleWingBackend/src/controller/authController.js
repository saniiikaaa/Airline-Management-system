const User=require('../model/users.model');
const jwt=require('jsonwebtoken');

//generating jwt
const generateToken=(userId)=>{
    return jwt.sign(
        {id:userId},
        process.env.jwt_secret,
        {expiresIn:"7d"}
    );
};

//Register Controller
exports.register=async (req,res)=>{
    try{
        const{name,email,password,phone,role} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({success:false,message:"Please provide all required fields"});
        }
    

//check existing user
const userExists=await User.findOne({email});
if(userExists){
    return res.status(400).json({success:false,message:"User already exists"});
}

//create new user (map frontend 'customer' to backend 'user')
const normalizedRole = role === 'customer' ? 'user' : role;
const user=await User.create({
    name,
    email,
    password,
    phone,
    role: normalizedRole || undefined,
});

res.status(201).json({
    success:true,
    message:"User registered successfully",
    token:generateToken(user._id),
    user:{
        id:user._id,
        username:user.name,
        email:user.email,
        role:user.role,
    }});
}
catch(error){
    res.status(500).json({success:false,message:"Registration failed",error:error.message})
}
};

//login user
exports.login=async (req,res)=>{
    try{
        const{email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({success:false,message:"Please provide all required fields"});
        }

        const user=await User.findOne({email}).select("+password");
        
        if(!user)
        {
            return res.status(401).json({success:false,message:"Invalid email or password"});
        }

        const isMatch=await user.comparePassword(password);
        if(!isMatch)
        {
            return res.status(401).json({success:false,message:"Invalid email or password"});
        }
        res.status(200).json({success:true,message:"Login successful",
            token: generateToken(user._id),
            user:{id:user._id,name:user.name,email:user.email,role:user.role}
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Login Failed",
            error:error.message
        });
    }};
