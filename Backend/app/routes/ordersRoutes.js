// Import the required modules
const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/ordersController');

router.post('/', ordersController.createOrder); //Route to create an order
router.get('/', ordersController.getOrders); // Route to fetch all orders
router.get('/:customerID', ordersController.getOrdersByCustomer); // Route to fetch orders for a specific customer customerID
router.patch('/:orderId/status', ordersController.updateOrderStatus); //Route to update the status of a specific order

module.exports = router;
