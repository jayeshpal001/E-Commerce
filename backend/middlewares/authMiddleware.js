const jwt  = require('jsonwebtoken');
const User = require('../models/User');
const protect  = async (req, res, next)=>{
    // let token; 
    // if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    //     try {
    //         token = req.headers.authorization.split(" ")[1]; 
    //         const decode =await jwt.verify(token, process.env.JWT_SECRET)
    //         console.log("Decoded User Id from token: ", decode.id);
    //         req.user = await User.findById(decode.id).select("-password")
    //         console.log("Requesting User: ", req.user.name);
    //         next();     
    //     } catch (error) {
    //         res.status(401).json({error: error.message})
    //     }
    // }
    // if (!token) {
    //     return res.status(401).json({message: "Not authorized, no token"})
    // }

   try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded User ID from token:", decoded.id);

    req.user = await User.findById(decoded.id).select("-password");
    console.log("Requesting User:", req.user.name);

    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}
module.exports = protect; 