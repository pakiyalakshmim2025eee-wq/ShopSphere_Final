
const jwt = require('jsonwebtoken')

const protect = (req, res, next) => {
    try {
        let token

        // Check Authorization Header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            token = req.headers.authorization.split(' ')[1]
        }

        // If token is missing
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized. Token missing'
            })
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        // Store user ID in request
        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        })
    }
}

module.exports = protect
