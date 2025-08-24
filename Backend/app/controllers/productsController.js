// Import the products model to access database-related functions
const productsModel = require('../models/productsModel');

//Gets all products, optionally filtered by league or term
exports.getAllProducts = async (req, res) => {
    const { league, term } = req.query;  // Extract the optional league and term query parameters from the request
    try {
        // Fetch products based on the provided filters, or get all if none are provided
        const products = await productsModel.getAllProducts({ league, term });
        res.json(products);
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
};

//Gets a specific product by its ID
exports.getProductById = async (req, res) => {
    // Extract the product ID from the request parameters
    const productId = req.params.id;
    try {
        // Fetch the product by its unique ID
        const product = await productsModel.getProductById(productId);
        if (product) {
            res.json(product);
        } else {
            res.status(404).send('Product not found');
        }
    } catch (err) {
        console.error('Error fetching product:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
};

// Controller to search for products by a search term
exports.searchProducts = async (req, res) => {
    // Extract the search term from the query parameters
    const term = req.query.term;
    try {
        // Perform a search using the term
        const results = await productsModel.searchProducts(term);
        res.json(results);
    } catch (error) {
        res.status(500).send({ message: "Error searching for products", error });
    }
};

// Controller to provide product recommendations based on customer search history
exports.getRecommendations = async (req, res) => {
    // Extract the customer ID from the authenticated user's data
    const customerID = req.user ? req.user.customerID : null;
    if (!customerID) {
      return res.status(401).json({ error: "No customer ID found. User must be logged in to get recommendations." });
    }

    try {
        // Fetch recommendations based on the user's search history
        const recommendations = await productsModel.getRecommendationsBasedOnSearchHistory(customerID);
        res.json(recommendations);
    } catch (error) {
        console.error('Error fetching recommendations:', error);
        res.status(500).json({ error: "Error fetching recommendations", details: error });
    }
};
