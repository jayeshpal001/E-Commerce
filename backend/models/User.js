const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
const userSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: [true, "Name must me required"], 
        minlength: [3, "Name must be at least 3 characters"], 
        trim: true
    },

    email: {
        type: String, 
        required: [true, "Email is required"], 
        unique: true, 
        trim: true, 
        lowercase: true, 
        match: [/\S+@\S+\.\S+/, "Invalid email format"]
    }, 

    password: {
        type: String, 
        required: [true, "password is required"], 
        minlength: [6, "Password must be at least 6 characters"]
    },
    otp: {
        type: String
    },
    isVerify: {
        type: Boolean, 
        default: false
    }
})

userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next(); 
    }
    try {
        const salt = await bcryptjs.genSalt(10); 
        this.password = await bcryptjs.hash(this.password, salt); 
        next(); 
    } catch (error) {
        console.error(error.message);
    }
})


module.exports = mongoose.model('User', userSchema); 