
const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');
const { uploadImage } = require('../controllers/fileController');

const protect = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

// Admin-only image upload
router.post('/upload', protect, admin, upload.single('image'), uploadImage);

module.exports = router;
