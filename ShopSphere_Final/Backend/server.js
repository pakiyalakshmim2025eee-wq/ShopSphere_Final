
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Connect MongoDB
connectDB()

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to ShopSphere Backend API!')
})

// Test API
app.get('/api/test', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'ShopSphere Backend is working successfully!'
    })
})

// Product Routes
const productRoutes = require('./routes/productRoutes')
app.use('/api/products', productRoutes)

// User Routes
const userRoutes = require('./routes/userRoutes')
app.use('/api/users', userRoutes)

// Order Routes
const orderRoutes = require('./routes/orderRoutes')
app.use('/api/orders', orderRoutes)

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API Route Not Found'
    })
})

// Server Port
const PORT = process.env.PORT || 5000

// Start Server
app.listen(PORT, () => {
    console.log(`ShopSphere Server running on port ${PORT}`)
})
