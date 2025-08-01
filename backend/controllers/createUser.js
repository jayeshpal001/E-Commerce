const User = require('../models/User');
const generateOtp = require('../utils/generateOtp');
const sendEmail = require('../utils/sendEmail');

const createUser = async (req, res) => {
  try {
      const { name, email, password } = req.body;
      const isExists = await User.findOne({email}); 
      if (isExists) {
        return res.status(400).json({message: "Email already exist"})
      }
      const otp =  generateOtp(); 
      const user = await User.create({name, email, password, otp}); 
     
     await sendEmail(
        email, 
        "Welcome to backend", 
        `Haa bhai prashant aa gya tumhara email with otp:  ${otp}`
      )
      res.status(201).json({ 
        message: "User created and email send Successfully",
        user
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }

}

module.exports = createUser; 