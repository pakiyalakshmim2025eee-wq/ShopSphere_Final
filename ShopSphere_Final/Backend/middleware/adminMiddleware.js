
const User = require('../models/User')

const admin = async (req, res, next) => {
    try {
        console.log('ADMIN MIDDLEWARE CALLED')
        console.log('User ID from token:', req.user?.id)

        if (!req.user || !req.user.id) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized'
            })
        }

        const user = await User.findById(req.user.id)

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        console.log('User Email:', user.email)
        console.log('User Role:', user.role)

        if (user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Admin only.'
            })
        }

        next()

    } catch (error) {
        console.log('Admin Middleware Error:', error.message)

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = admin
