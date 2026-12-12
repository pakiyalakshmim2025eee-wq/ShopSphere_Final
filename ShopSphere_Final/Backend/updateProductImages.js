
require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

const searchTerms = {
    'Bluetooth Speaker': 'bluetooth speaker',
    'Wireless Mouse': 'computer wireless mouse',
    'Mechanical Keyboard': 'mechanical keyboard',
    'USB-C Hub': 'usb c hub',
    'Power Bank': 'power bank',
    'Smart Watch': 'smartwatch',
    'Gaming Headset': 'gaming headset',
    'Laptop Stand': 'laptop stand',
    'Webcam': 'webcam',
    'Portable SSD': 'portable ssd',
    'Tablet': 'tablet',
    'Bluetooth Earbuds': 'wireless earbuds',
    'LED Monitor': 'computer monitor',
    'Phone Charger': 'phone charger',
    'Wireless Keyboard': 'wireless keyboard',

    'Cotton T-Shirt': 'cotton t shirt',
    'Casual Shirt': 'casual shirt',
    'Denim Jeans': 'denim jeans',
    'Summer Dress': 'summer dress',
    'Hoodie': 'hoodie',
    'Formal Shirt': 'formal shirt',
    'Kurti': 'kurti',
    'Jacket': 'jacket',
    'Track Pants': 'track pants',
    'Cotton Saree': 'saree',
    'Top': 'women top',
    'Shorts': 'shorts clothing',
    'Sweatshirt': 'sweatshirt',
    'Leggings': 'leggings',
    'Casual Trousers': 'casual trousers',

    'Running Shoes': 'running shoes',
    'Casual Sneakers': 'casual sneakers',
    'Sports Shoes': 'sports shoes',
    'Formal Shoes': 'formal shoes',
    'Walking Shoes': 'walking shoes',
    'Sandals': 'sandals',
    'Flip Flops': 'flip flops',
    'Loafers': 'loafers shoes',
    'Canvas Shoes': 'canvas shoes',
    'Boots': 'boots shoes',
    'Training Shoes': 'training shoes',
    'Slip-On Shoes': 'slip on shoes',
    'School Shoes': 'school shoes',
    'Heels': 'high heels',
    'House Slippers': 'house slippers',

    'Leather Wallet': 'leather wallet',
    'Travel Backpack': 'travel backpack',
    'Sunglasses': 'sunglasses',
    'Wrist Watch': 'wrist watch',
    'Belt': 'leather belt',
    'Handbag': 'women handbag',
    'Cap': 'baseball cap',
    'Laptop Bag': 'laptop bag',
    'Travel Pouch': 'travel pouch',
    'Keychain': 'keychain',
    'Scarf': 'scarf',
    'Bracelet': 'bracelet',
    'Water Bottle': 'water bottle',
    'Card Holder': 'card holder',
    'Shoulder Bag': 'shoulder bag',

    'Face Wash': 'face wash',
    'Moisturizer': 'moisturizer cream',
    'Sunscreen': 'sunscreen',
    'Face Serum': 'face serum',
    'Lip Balm': 'lip balm',
    'Body Lotion': 'body lotion',
    'Shampoo': 'shampoo bottle',
    'Conditioner': 'hair conditioner',
    'Face Toner': 'face toner',
    'Compact Powder': 'compact powder makeup',
    'Makeup Brush Set': 'makeup brush set',
    'Hand Cream': 'hand cream',
    'Face Mask': 'face mask skincare',
    'Body Wash': 'body wash',
    'Lipstick': 'lipstick'
};

const categoryTerms = {
    Electronics: 'electronics gadgets',
    Fashion: 'fashion clothing',
    Footwear: 'shoes footwear',
    Accessories: 'fashion accessories',
    Beauty: 'beauty skincare products'
};

const usedImages = new Set();

async function searchProductImage(productName) {
    const query = searchTerms[productName] || productName;

    try {
        const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=30`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Image search failed');
        }

        const data = await response.json();

        const candidates = data.products || [];

        // Prefer an image that has not already been assigned.
        const imageProduct = candidates.find(item => {
            const image = item.images?.[0] || item.thumbnail;
            return image && !usedImages.has(image);
        });

        if (imageProduct) {
            const image = imageProduct.images?.[0] || imageProduct.thumbnail;
            usedImages.add(image);
            return image;
        }

    } catch (error) {
        console.log(`Search issue for ${productName}: ${error.message}`);
    }

    return null;
}

async function getFallbackImage(category) {
    try {
        const query = categoryTerms[category] || 'products';

        const response = await fetch(
            `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=30`
        );

        if (!response.ok) return null;

        const data = await response.json();

        const item = (data.products || []).find(product => {
            const image = product.images?.[0] || product.thumbnail;
            return image && !usedImages.has(image);
        });

        if (item) {
            const image = item.images?.[0] || item.thumbnail;
            usedImages.add(image);
            return image;
        }

    } catch (error) {
        console.log(`Fallback issue: ${error.message}`);
    }

    return null;
}

async function updateProductImages() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');

        const products = await Product.find({
            image: { $not: /^products\// }
        });

        console.log(`Found ${products.length} products to update`);

        let updated = 0;
        let skipped = 0;

        for (const product of products) {
            console.log(`Searching image: ${product.name}`);

            let imageUrl = await searchProductImage(product.name);

            if (!imageUrl) {
                imageUrl = await getFallbackImage(product.category);
            }

            if (!imageUrl) {
                console.log(`No suitable image found: ${product.name}`);
                skipped++;
                continue;
            }

            product.image = imageUrl;
            await product.save();

            updated++;
            console.log(`Updated: ${product.name}`);
        }

        console.log('\nImage update completed!');
        console.log(`Updated: ${updated}`);
        console.log(`Skipped: ${skipped}`);

    } catch (error) {
        console.error('Image update failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

updateProductImages();
