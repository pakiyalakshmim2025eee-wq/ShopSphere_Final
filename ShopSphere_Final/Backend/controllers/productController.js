
const Product = require('../models/Product');

const { GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const s3 = require('../config/s3');

// Generate temporary image URL
const addImageUrls = async (products) => {
    const items = Array.isArray(products) ? products : [products];

    return Promise.all(items.map(async (product) => {
        const item = product.toObject();

        if (item.image && item.image.startsWith('products/')) {
            item.imageUrl = await getSignedUrl(
                s3,
                new GetObjectCommand({
                    Bucket: process.env.AWS_BUCKET_NAME,
                    Key: item.image
                }),
                { expiresIn: 3600 }
            );
        }

        return item;
    }));
};

// GET all products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        const productsWithImages = await addImageUrls(products);

        res.status(200).json({
            success: true,
            products: productsWithImages
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET single product
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const productWithImage = await addImageUrls(product);

        res.status(200).json({
            success: true,
            product: productWithImage[0]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ADD new product
const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        const productWithImage = await addImageUrls(product);

        res.status(201).json({
            success: true,
            message: 'Product added successfully',
            product: productWithImage[0]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE product
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const productWithImage = await addImageUrls(product);

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            product: productWithImage[0]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
