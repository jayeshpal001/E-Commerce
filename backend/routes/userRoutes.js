const express = require('express');
const router = express.Router(); 
const createUser = require('../controllers/createUser');
const loginUser = require('../controllers/loginUser');
const userProfile = require('../controllers/userProfile');
const protect = require('../middlewares/authMiddleware');

router.post('/register', createUser); 
router.post('/login', loginUser)
router.get('/profile',protect, userProfile)


module.exports = router; 