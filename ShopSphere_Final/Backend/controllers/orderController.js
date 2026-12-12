
const Order = require('../models/Order');
const Product = require('../models/Product');

const MINIMUM_ORDER_AMOUNT = 3000;
const DISCOUNT_PERCENTAGE = 10;
const SHIPPING_CHARGE = 0;

// Offer expires on December 31, 2026 at 11:59:59 PM IST
const OFFER_END_DATE = new Date('2026-12-31T23:59:59+05:30');

// CREATE ORDER
const createOrder = async (req, res) => {
    const updatedProducts = [];

    try {
        const { products, shippingAddress, paymentMethod } = req.body;

        if (!products || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please add products to your order'
            });
        }

        if (!shippingAddress || !paymentMethod) {
            return res.status(400).json({
                success: false,
                message: 'Shipping address and payment method are required'
            });
        }

        // Combine duplicate product IDs
        const productQuantities = new Map();

        for (const item of products) {
            const productId = item.product || item.productId;
            const quantity = Number(item.quantity);

            if (!productId || !Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid product or quantity'
                });
            }

            productQuantities.set(
                String(productId),
                (productQuantities.get(String(productId)) || 0) + quantity
            );
        }

        let subtotal = 0;
        const orderProducts = [];

        for (const [productId, quantity] of productQuantities) {
            const product = await Product.findById(productId);

            if (!product) {
                throw new Error('One or more products were not found');
            }

            if (product.stock < quantity) {
                throw new Error(`Insufficient stock for ${product.name}`);
            }

            const updatedProduct = await Product.findOneAndUpdate(
                {
                    _id: productId,
                    stock: { $gte: quantity }
                },
                {
                    $inc: { stock: -quantity }
                },
                { new: true }
            );

            if (!updatedProduct) {
                throw new Error(`Insufficient stock for ${product.name}`);
            }

            updatedProducts.push({
                productId,
                quantity
            });

            subtotal += product.price * quantity;

            orderProducts.push({
                product: product._id,
                quantity
            });
        }

        // Apply discount only before offer expiry
        const offerIsActive = new Date() <= OFFER_END_DATE;

        const discount =
            offerIsActive && subtotal >= MINIMUM_ORDER_AMOUNT
                ? Math.round(subtotal * DISCOUNT_PERCENTAGE / 100)
                : 0;

        const totalAmount = subtotal - discount + SHIPPING_CHARGE;

        const order = await Order.create({
            user: req.user.id,
            products: orderProducts,
            subtotal,
            discount,
            totalAmount,
            shippingCharge: SHIPPING_CHARGE,
            shippingAddress,
            paymentMethod
        });

        return res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            order
        });

    } catch (error) {
        // Restore stock if order creation fails
        for (const item of updatedProducts) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stock: item.quantity } }
            );
        }

        return res.status(400).json({
            success: false,
            message: error.message || 'Failed to place order'
        });
    }
};


// GET LOGGED-IN USER ORDERS
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        })
            .populate('products.product', 'name price image')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL ORDERS (ADMIN)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email')
            .populate('products.product', 'name price image')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE ORDER STATUS (ADMIN)
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const orderStatus = req.body.orderStatus || req.body.status;

        const allowedStatuses = [
            'Placed',
            'Processing',
            'Shipped',
            'Delivered',
            'Cancelled'
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order status'
            });
        }

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        order.orderStatus = orderStatus;
        await order.save();

        return res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            order
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// CANCEL MY ORDER
const cancelMyOrder = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        if (!['Placed', 'Processing'].includes(order.orderStatus)) {
            return res.status(400).json({
                success: false,
                message: 'This order cannot be cancelled'
            });
        }

        for (const item of order.products) {
            await Product.findByIdAndUpdate(
                item.product,
                { $inc: { stock: item.quantity } }
            );
        }

        order.orderStatus = 'Cancelled';
        await order.save();

        return res.status(200).json({
            success: true,
            message: 'Order cancelled successfully',
            order
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE PAYMENT STATUS (ADMIN)
const updatePaymentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const paymentStatus = req.body.paymentStatus || req.body.status;

        const allowedStatuses = ['Pending', 'Paid', 'Failed'];

        if (!allowedStatuses.includes(paymentStatus)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payment status'
            });
        }

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        order.paymentStatus = paymentStatus;
        await order.save();

        return res.status(200).json({
            success: true,
            message: 'Payment status updated successfully',
            order
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
    cancelMyOrder,
    updatePaymentStatus
};
