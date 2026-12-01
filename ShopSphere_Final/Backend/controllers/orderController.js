
const Order = require('../models/Order')
const Product = require('../models/Product')

// PLACE NEW ORDER
const createOrder = async (req, res) => {
    try {
        const {
            products,
            shippingAddress,
            paymentMethod
        } = req.body

        if (
            !products ||
            products.length === 0 ||
            !shippingAddress ||
            !paymentMethod
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all order details'
            })
        }

        let totalAmount = 0
        const orderProducts = []

        for (const item of products) {
            const product = await Product.findById(item.product)

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found'
                })
            }

            if (
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid product quantity'
                })
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${product.name}`
                })
            }

            totalAmount += product.price * item.quantity

            orderProducts.push({
                product: product._id,
                quantity: item.quantity
            })
        }

        const order = await Order.create({
            user: req.user.id,
            products: orderProducts,
            totalAmount,
            shippingAddress,
            paymentMethod
        })

        // Reduce product stock
        for (const item of orderProducts) {
            await Product.findByIdAndUpdate(
                item.product,
                { $inc: { stock: -item.quantity } }
            )
        }

        res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            order
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// GET LOGGED-IN USER ORDERS
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).populate('products.product', 'name price image')

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = {
    createOrder,
    getMyOrders
}
