// Import the database connection
const db = require('../../database.js');

// Retrieve all products, optionally filtered by league and term
exports.getAllProducts = (params) => {
    return new Promise((resolve, reject) => {
        // Base query to retrieve all products
        let query = 'SELECT * FROM Product WHERE 1=1';
        let sqlParams = [];

        // Add league filter if provided
        if (params.league) {
            query += ' AND prodCategory = ?';
            sqlParams.push(params.league);
        }

        // Add search term filter if provided
        if (params.term) {
            query += ' AND prodName LIKE ?';
            sqlParams.push(`%${params.term}%`);
        }

        // Execute the query with the assembled filters
        db.query(query, sqlParams, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};


// Retrieve a specific product by its ID
exports.getProductById = (productId) => {
    return new Promise((resolve, reject) => {
         // Query to find a product by its unique product ID
        db.query('SELECT * FROM Product WHERE productID = ?', [productId], (err, results) => {
            if (err) reject(err);
            else resolve(results[0]);
        });
    });
};

// Search for products based on a search term
exports.searchProducts = (term) => {
    return new Promise((resolve, reject) => {
        // SQL query to search products by name using the search term
        db.query("SELECT * FROM Product WHERE prodName LIKE ?", [`%${term}%`], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};

// Retrieve products by a specific league category
exports.getProductsByLeague = (league) => {
    return new Promise((resolve, reject) => {
         // SQL query to filter products by category (league)
        db.query("SELECT * FROM Product WHERE prodCategory = ?", [league], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};

// Retrieve personalized product recommendations based on a customer's search history
exports.getRecommendationsBasedOnSearchHistory = (customerID) => {
    return new Promise((resolve, reject) => {
        // If the customer ID is provided, return recent products based on their search history
        const query = customerID ?
            `SELECT p.* FROM Product p JOIN SearchHistory sh ON p.prodName LIKE CONCAT('%', sh.keyword, '%') WHERE sh.customerID = ? ORDER BY sh.searchHistoryID DESC LIMIT 3` :
            // If not, return three random products
            `SELECT * FROM Product ORDER BY RAND() LIMIT 3`;
            // Execute the query using the customer ID (if provided)
        db.query(query, [customerID], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};




