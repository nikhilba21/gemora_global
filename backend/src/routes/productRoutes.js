const express = require('express');
const { getProducts, getProductBySlug, getRecommendations, createProduct } = require('../controllers/productController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.get('/:slug/recommendations', getRecommendations);
router.post('/', authenticate, authorize('ADMIN'), createProduct);

module.exports = router;
