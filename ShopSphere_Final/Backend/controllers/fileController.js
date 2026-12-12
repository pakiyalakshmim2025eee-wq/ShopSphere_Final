
const {
    PutObjectCommand,
    GetObjectCommand
} = require('@aws-sdk/client-s3');

const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { randomUUID } = require('crypto');

const s3 = require('../config/s3');

const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select an image'
            });
        }

        const fileKey = `products/${randomUUID()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

        await s3.send(new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: fileKey,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        }));

        const imageUrl = await getSignedUrl(
            s3,
            new GetObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: fileKey
            }),
            { expiresIn: 3600 }
        );

        res.status(201).json({
            success: true,
            message: 'Image uploaded successfully',
            fileKey,
            imageUrl
        });

    } catch (error) {
        console.error('S3 Upload Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Image upload failed'
        });
    }
};

module.exports = { uploadImage };
