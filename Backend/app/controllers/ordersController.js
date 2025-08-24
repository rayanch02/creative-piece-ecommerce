// Import the orders model to access database-related functions
const ordersModel = require('../models/ordersModel');

//Creates a new order
exports.createOrder = async (req, res) => {
    try {
        //Create the order using data from the request body
        const orderID = await ordersModel.createOrder(req.body);
        // Respond with the order ID and success message
        res.status(201).json({ message: 'Order created successfully', orderID });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: "Failed to create order", error: error.message });
    }
};

//Retrieving all the orders
exports.getOrders = async (req, res) => {
    try {
        // Retrieve all orders from the database
        const orders = await ordersModel.getOrders();
        // Respond with the orders in JSON format
        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ message: "Failed to fetch orders", error: error.message });
    }
};

//Getting orders by a specifc customer
exports.getOrdersByCustomer = async (req, res) => {
    // Extract the customer ID from the route parameters
    const customerID = req.params.customerID;
    try {
        // Retrieve orders associated with the given customer ID
        const orders = await ordersModel.getOrdersByCustomer(customerID);
        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders for customer:', error);
        res.status(500).json({ message: "Failed to fetch orders for customer", error: error.message });
    }
};

//Updating the status of an existing order
exports.updateOrderStatus = async (req, res) => {
    const { orderId } = req.params; // Extract the order ID from the route parameters
    const { status } = req.body; // Expected to receive 'Completed'
  
    try {
      await ordersModel.updateOrderStatus(orderId, status);
      res.json({ message: 'Order status updated successfully.' }); // Respond with a success message if the status was updated
    } catch (error) {
      console.error('Error updating order status:', error);
      res.status(500).json({ message: 'Failed to update order status', error: error.message });
    }
  };
  