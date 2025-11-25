const express = require('express');
const router = express.Router();
const {
  authUser,
  registerUser,
  getUserProfile,
  updateUserProfile,
  addToCart,
  removeFromCart,
  clearCart,
  addToWishlist,
  removeFromWishlist,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', registerUser);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/cart').post(protect, addToCart);
router.route('/cart/clear').delete(protect, clearCart);
router.route('/cart/:id').delete(protect, removeFromCart);
router.route('/wishlist').post(protect, addToWishlist);
router.route('/wishlist/:id').delete(protect, removeFromWishlist);

module.exports = router;
