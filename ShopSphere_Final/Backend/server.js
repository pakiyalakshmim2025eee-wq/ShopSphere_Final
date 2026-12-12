
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// CORS Configuration
const allowedOrigins = [
    'https://shopspherefinal.vercel.app',
    'http://localhost:5173'
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

app.use(express.json());

// Connect MongoDB
connectDB();

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to ShopSphere Backend API!');
});

// Test API
app.get('/api/test', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'ShopSphere Backend is working successfully!'
    });
});

// Import Routes
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const fileRoutes = require('./routes/fileRoutes');

// Register Routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/files', fileRoutes);

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API Route Not Found'
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);

    res.status(400).json({
        success: false,
        message: err.message || 'Something went wrong'
    });
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
    console.log(`ShopSphere Server running on port ${PORT}`);
});
