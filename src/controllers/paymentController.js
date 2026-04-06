const { validationResult } = require('express-validator');

// Simulated order store
const orders = [];
let orderCounter = 1000;

// @desc    Process payment (mockup)
// @route   POST /api/payment/checkout
// @access  Private
const checkout = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }

  const { items, cardNumber, cardHolder, expiry, cvv } = req.body;

  // Simulate payment processing (random success/failure for demo)
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Mock: card numbers ending in 0000 always fail
  if (cardNumber && cardNumber.endsWith('0000')) {
    return res.status(402).json({
      success: false,
      message: 'Payment declined. Insufficient funds.',
      errorCode: 'PAYMENT_DECLINED',
    });
  }

  // Generate order
  const order = {
    orderId: 'ORD-' + (orderCounter++),
    transactionId: 'TXN-' + Date.now(),
    userId: req.user.id,
    items,
    totalAmount,
    currency: 'INR',
    status: 'SUCCESS',
    paymentMethod: 'CARD',
    cardLast4: cardNumber ? cardNumber.slice(-4) : '****',
    timestamp: new Date(),
  };

  orders.push(order);

  res.json({
    success: true,
    message: 'Payment processed successfully!',
    data: {
      orderId: order.orderId,
      transactionId: order.transactionId,
      amount: totalAmount,
      currency: 'INR',
      status: 'SUCCESS',
      timestamp: order.timestamp,
    },
  });
};

// @desc    Get order history
// @route   GET /api/payment/orders
// @access  Private
const getOrders = (req, res) => {
  const userOrders = orders.filter((o) => o.userId === req.user.id);
  res.json({
    success: true,
    count: userOrders.length,
    data: userOrders,
  });
};

// @desc    Get single order
// @route   GET /api/payment/orders/:orderId
// @access  Private
const getOrder = (req, res) => {
  const order = orders.find(
    (o) => o.orderId === req.params.orderId && o.userId === req.user.id
  );

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  res.json({ success: true, data: order });
};

// @desc    Refund mockup
// @route   POST /api/payment/refund
// @access  Private
const refund = (req, res) => {
  const { orderId, reason } = req.body;

  const order = orders.find((o) => o.orderId === orderId && o.userId === req.user.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  if (order.status === 'REFUNDED') {
    return res.status(400).json({ success: false, message: 'Order already refunded' });
  }

  order.status = 'REFUNDED';
  order.refundReason = reason;
  order.refundedAt = new Date();

  res.json({
    success: true,
    message: 'Refund processed successfully',
    data: {
      orderId: order.orderId,
      refundAmount: order.totalAmount,
      status: 'REFUNDED',
      refundedAt: order.refundedAt,
    },
  });
};

module.exports = { checkout, getOrders, getOrder, refund };
