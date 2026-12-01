
const express = require('express')
const router = express.Router()

const {
    registerUser,
    loginUser,
    getUserProfile
} = require('../controllers/userController')

const protect = require('../middleware/authMiddleware')

// Registration API
router.post('/register', registerUser)

// Login API
router.post('/login', loginUser)

// Protected Profile API
router.get('/profile', protect, getUserProfile)

module.exports = router
