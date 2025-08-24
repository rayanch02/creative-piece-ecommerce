//Importing the needed modules
const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController'); 
const verifyToken = require('../middleware/authMiddleware'); 

router.get('/', customerController.getAllCustomers); //Route to get all the customers
router.post('/register', customerController.register); //Route to register a new customer
router.post('/login', customerController.login); //Route to authenticate and log in the customer
router.post('/store-search', verifyToken, customerController.storeSearchHistory); //Route to store the customer's search history

// Export the router to make it available for use in other parts of the application
module.exports = router;
