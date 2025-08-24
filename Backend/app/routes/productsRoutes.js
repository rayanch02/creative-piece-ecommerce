//// Import necessary modules
const express = require('express');
const router = express.Router(); // Create a new router object
const productsController = require('../controllers/productsController');
const verifyToken = require('../middleware/authMiddleware'); // Import middleware to verify JWT tokens

router.get('/products/search', productsController.searchProducts); // Route to search for products based on a search term
router.get('/products', productsController.getAllProducts); // Route to fetch all products, optionally filtered by query parameters (e.g., league or term)
router.get('/products/:id', productsController.getProductById); // Route to get a single product by its unique product ID
router.get('/recommendations', verifyToken, productsController.getRecommendations); // Route to fetch personalized recommendations for the authenticated user

module.exports = router;
