
const User = require('../models/User');
const bcryptjs = require('bcryptjs');
const generateToken = require('../utils/generateToken');

const loginUser =async (req, res)=>{
    try {
        const {email, password} = req.body; 
    const user = await User.findOne({email}); 
    if (!user) {
        return res.status(400).json({message: "Email is not register"})
    }
    const isMatch =await bcryptjs.compare(password, user.password); 

    if (!isMatch) {
        return res.status(400).json({message: "invalid password"})
    }
   const token  = generateToken(user._id); 
   res.cookie("token", token, {
     httpOnly: true, 
     secure: false, 
     sameSite: "strict", 
     maxAge: 24*60*60*1000
   })
    res.status(200).json({
        message: "login successfull", 
        token, 
        user
    })
    } catch (error) {
        res.status(500).json({eror: error.message})
    }
}

module.exports = loginUser; 