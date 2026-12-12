
require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

const demoProducts = {
  Electronics: [
    'Bluetooth Speaker', 'Wireless Mouse', 'Mechanical Keyboard',
    'USB-C Hub', 'Power Bank', 'Smart Watch', 'Gaming Headset',
    'Laptop Stand', 'Webcam', 'Portable SSD', 'Tablet',
    'Bluetooth Earbuds', 'LED Monitor', 'Phone Charger',
    'Wireless Keyboard'
  ],

  Fashion: [
    'Cotton T-Shirt', 'Casual Shirt', 'Denim Jeans',
    'Summer Dress', 'Hoodie', 'Formal Shirt', 'Kurti',
    'Jacket', 'Track Pants', 'Cotton Saree', 'Top',
    'Shorts', 'Sweatshirt', 'Leggings', 'Casual Trousers'
  ],

  Footwear: [
    'Running Shoes', 'Casual Sneakers', 'Sports Shoes',
    'Formal Shoes', 'Walking Shoes', 'Sandals',
    'Flip Flops', 'Loafers', 'Canvas Shoes', 'Boots',
    'Training Shoes', 'Slip-On Shoes', 'School Shoes',
    'Heels', 'House Slippers'
  ],

  Accessories: [
    'Leather Wallet', 'Travel Backpack', 'Sunglasses',
    'Wrist Watch', 'Belt', 'Handbag', 'Cap',
    'Laptop Bag', 'Travel Pouch', 'Keychain',
    'Scarf', 'Bracelet', 'Water Bottle',
    'Card Holder', 'Shoulder Bag'
  ],

  Beauty: [
    'Face Wash', 'Moisturizer', 'Sunscreen',
    'Face Serum', 'Lip Balm', 'Body Lotion',
    'Shampoo', 'Conditioner', 'Face Toner',
    'Compact Powder', 'Makeup Brush Set',
    'Hand Cream', 'Face Mask', 'Body Wash',
    'Lipstick'
  ],

  // Electronics already has existing products.
  // This category list is used to fill it up to 15.
};

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connected');

    for (const [category, names] of Object.entries(demoProducts)) {
      const existingCount = await Product.countDocuments({ category });
      const missingCount = Math.max(0, 15 - existingCount);

      if (missingCount === 0) {
        console.log(`${category}: Already has 15 or more products`);
        continue;
      }

      const newProducts = names
        .slice(0, missingCount)
        .map((name, index) => ({
          name,
          description: `Quality ${name.toLowerCase()} for everyday use.`,
          price: 499 + (index * 150),
          category,
          image: `https://placehold.co/600x400?text=${encodeURIComponent(name)}`,
          stock: 10 + index
        }));

      await Product.insertMany(newProducts);

      console.log(`${category}: Added ${missingCount} products`);
    }

    // Verify product counts
    console.log('\nFinal category counts:');

    for (const category of Object.keys(demoProducts)) {
      const count = await Product.countDocuments({ category });
      console.log(`${category}: ${count} products`);
    }

    console.log('\nProduct seeding completed successfully!');

  } catch (error) {
    console.error('Seeding error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
