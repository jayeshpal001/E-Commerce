const User = require('../models/User');

const userProfile = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(404).json({ message: "User not found" })
        }
        res.status(200).json({ user: req.user });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
    // const user = await User.find()
    // res.status(200).json({
    //     user
    // })
}
module.exports = userProfile; 