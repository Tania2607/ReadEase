const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProductReview, seedProducts } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getProducts);
router.route('/seed').post(seedProducts);
router.route('/:id').get(getProductById);
router.route('/:id/reviews').post(protect, createProductReview);

module.exports = router;
