const express = require('express');
const { uploadImage, uploadMultipleImages } = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/multer');

const router = express.Router();

// Multer error handler
const handleMulterError = (err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'File too large. Max size is 5MB.' });
  }
  if (err.message) {
    return res.status(400).json({ success: false, message: err.message });
  }
  next(err);
};

// Single image upload
router.post(
  '/image',
  protect,
  (req, res, next) => upload.single('image')(req, res, (err) => handleMulterError(err, req, res, next)),
  uploadImage
);

// Multiple images upload (max 5)
router.post(
  '/images',
  protect,
  (req, res, next) => upload.array('images', 5)(req, res, (err) => handleMulterError(err, req, res, next)),
  uploadMultipleImages
);

module.exports = router;
