const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const bcrypt = require('bcryptjs');

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
      cart: user.cart,
      wishlist: user.wishlist,
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const user = await User.create({ name, email, password });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
      cart: user.cart,
      wishlist: user.wishlist,
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      cart: user.cart,
      wishlist: user.wishlist,
      createdAt: user.createdAt,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    
    const updatedUser = await user.save();
    
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// --------------------------
// Cart
// --------------------------

// Add to Cart
// POST /api/users/cart
const addToCart = asyncHandler(async (req, res) => {
  const { product, qty } = req.body;
  console.log("Adding to cart:", product);

  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Migration: Remove items that don't match new schema
  user.cart = user.cart.filter(item => item.productId && item.title);

  const itemExists = user.cart.find(item => item.productId === product.productId);

  if (itemExists) {
    // Set absolute quantity instead of adding
    itemExists.qty = qty || 1;
  } else {
    user.cart.push({ ...product, qty: qty || 1 });
  }

  try {
    await user.save();
    res.json(user.cart);
  } catch (error) {
    console.error("Cart Save Error:", error);
    res.status(500);
    throw new Error('Failed to save cart: ' + error.message);
  }
});

// Remove from Cart
// DELETE /api/users/cart/:id
const removeFromCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Migration: Remove items that don't match new schema
  user.cart = user.cart.filter(item => item.productId && item.title);

  user.cart = user.cart.filter(item => item.productId !== req.params.id);
  await user.save();
  res.json(user.cart);
});

// Clear Cart
// DELETE /api/users/cart/clear
const clearCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.cart = [];
  await user.save();
  res.json({ message: 'Cart cleared successfully' });
});

// --------------------------
// Wishlist
// --------------------------

// Add to Wishlist
// POST /api/users/wishlist
const addToWishlist = asyncHandler(async (req, res) => {
  const { product } = req.body;
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Migration: Remove items that don't match new schema
  user.wishlist = user.wishlist.filter(item => item.productId && item.title);

  const exists = user.wishlist.find(item => item.productId === product.productId);
  if (!exists) user.wishlist.push(product);

  await user.save();
  res.json(user.wishlist);
});

// Remove from Wishlist
// DELETE /api/users/wishlist/:id
const removeFromWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Migration: Remove items that don't match new schema
  user.wishlist = user.wishlist.filter(item => item.productId && item.title);

  user.wishlist = user.wishlist.filter(item => item.productId !== req.params.id);
  await user.save();
  res.json(user.wishlist);
});

module.exports = {
  authUser,
  registerUser,
  getUserProfile,
  updateUserProfile,
  addToCart,
  removeFromCart,
  clearCart,
  addToWishlist,
  removeFromWishlist,
};
