
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const {
    PutObjectCommand
} = require('@aws-sdk/client-s3');

const s3 = require('./config/s3');
const Product = require('./models/Product');

const IMAGE_FOLDER = path.join(__dirname, 'product-images');

const normalize = (value) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');

const contentTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png'
};

async function uploadProductImages() {
    try {
        if (!process.env.MONGO_URI || !process.env.AWS_BUCKET_NAME) {
            throw new Error('MONGO_URI or AWS_BUCKET_NAME is missing in .env');
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');

        const products = await Product.find({});
        let matched = [];
        let unmatched = [];

        const categories = [
            'Electronics',
            'Fashion',
            'Footwear',
            'Accessories',
            'Beauty'
        ];

        for (const category of categories) {
            const categoryPath = path.join(IMAGE_FOLDER, category);

            if (!fs.existsSync(categoryPath)) {
                console.log(`Folder missing: ${category}`);
                continue;
            }

            const files = fs.readdirSync(categoryPath);

            for (const filename of files) {
                const extension = path.extname(filename).toLowerCase();

                if (!contentTypes[extension]) continue;

                const productName = path.basename(filename, extension);

                const matches = products.filter(product =>
                    normalize(product.name) === normalize(productName) &&
                    normalize(product.category) === normalize(category)
                );

                if (matches.length === 1) {
                    matched.push({
                        product: matches[0],
                        category,
                        filename,
                        filePath: path.join(categoryPath, filename),
                        contentType: contentTypes[extension]
                    });
                } else {
                    unmatched.push(`${category}/${filename}`);
                }
            }
        }

        console.log('\n--- IMAGE MATCH REPORT ---');
        console.log(`Matched images: ${matched.length}`);
        console.log(`Unmatched images: ${unmatched.length}`);

        matched.forEach(item => {
            console.log(
                `MATCH: ${item.product.name} -> ${item.category}/${item.filename}`
            );
        });

        unmatched.forEach(file => {
            console.log(`NO MATCH: ${file}`);
        });

        if (process.argv.includes('--upload')) {
            console.log('\nStarting S3 upload...');

            for (const item of matched) {
                const fileKey =
                    `products/${item.category}/${item.filename}`;

                const fileBuffer = fs.readFileSync(item.filePath);

                await s3.send(new PutObjectCommand({
                    Bucket: process.env.AWS_BUCKET_NAME,
                    Key: fileKey,
                    Body: fileBuffer,
                    ContentType: item.contentType
                }));

                await Product.updateOne(
                    { _id: item.product._id },
                    { $set: { image: fileKey } }
                );

                console.log(`Uploaded and updated: ${item.product.name}`);
            }

            console.log('\nAll matched images uploaded successfully!');
        } else {
            console.log('\nDRY RUN ONLY. No files uploaded or database records changed.');
            console.log('If the report is correct, run: node uploadProductImages.js --upload');
        }

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

uploadProductImages();
