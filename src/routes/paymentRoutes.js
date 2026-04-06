const express = require('express');
const { body } = require('express-validator');
const { checkout, getOrders, getOrder, refund } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

const checkoutValidation = [
  body('items')
    .isArray({ min: 1 }).withMessage('Items must be a non-empty array'),
  body('items.*.name')
    .notEmpty().withMessage('Each item must have a name'),
  body('items.*.price')
    .isFloat({ min: 0 }).withMessage('Each item price must be a positive number'),
  body('items.*.quantity')
    .isInt({ min: 1 }).withMessage('Each item quantity must be at least 1'),
  body('cardNumber')
    .notEmpty().withMessage('Card number is required')
    .isLength({ min: 16, max: 16 }).withMessage('Card number must be 16 digits')
    .isNumeric().withMessage('Card number must contain only digits'),
  body('cardHolder')
    .trim().notEmpty().withMessage('Card holder name is required'),
  body('expiry')
    .notEmpty().withMessage('Expiry date is required')
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/).withMessage('Expiry must be in MM/YY format'),
  body('cvv')
    .notEmpty().withMessage('CVV is required')
    .isLength({ min: 3, max: 4 }).withMessage('CVV must be 3-4 digits')
    .isNumeric().withMessage('CVV must contain only digits'),
];

// All payment routes require authentication
router.use(protect);

router.post('/checkout', checkoutValidation, checkout);
router.get('/orders', getOrders);
router.get('/orders/:orderId', getOrder);
router.post('/refund', refund);

module.exports = router;
