const { validationResult } = require('express-validator');
const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = (req, res) => {
  const products = Product.findAll();
  res.json({ success: true, count: products.length, data: products });
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProduct = (req, res) => {
  const product = Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
};

// @desc    Create product
// @route   POST /api/products
// @access  Private (Admin)
const createProduct = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }

  const { name, description, price, category, stock } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  const product = Product.create({ name, description, price, category, stock, image });

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: product,
  });
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin)
const updateProduct = (req, res) => {
  const product = Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const updated = Product.update(req.params.id, req.body);
  res.json({ success: true, message: 'Product updated', data: updated });
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
const deleteProduct = (req, res) => {
  const deleted = Product.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, message: 'Product deleted successfully' });
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
