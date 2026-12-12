
const express = require('express')
const router = express.Router()

const {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
    cancelMyOrder,
    updatePaymentStatus
} = require('../controllers/orderController')

const protect = require('../middleware/authMiddleware')
const admin = require('../middleware/adminMiddleware')

// Customer routes
router.post('/', protect, createOrder)
router.get('/myorders', protect, getMyOrders)
router.put('/:id/cancel', protect, cancelMyOrder)

// Admin routes
router.get('/admin/all', protect, admin, getAllOrders)
router.put('/admin/:id', protect, admin, updateOrderStatus)
router.put('/admin/:id/payment', protect, admin, updatePaymentStatus)

module.exports = router
