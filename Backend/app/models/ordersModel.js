const db = require('../../database.js'); // Import the database connection

//Create a new order in the Orders table
exports.createOrder = (orderDetails) => {
    return new Promise((resolve, reject) => {
        // Destructure the order details for clarity
        const { customerID, totalAmount, addressLine1, addressLine2, city, country } = orderDetails;
        console.log('Inserting order with customerID:', customerID);  // Check the customerID is received

         // SQL query to insert a new order, using the current time for `orderDate`
        const query = `INSERT INTO Orders (customerID, orderDate, totalAmount, addressLine1, addressLine2, city, country) VALUES (?, NOW(), ?, ?, ?, ?, ?)`;
        // Execute the query and handle the results
        db.query(query, [customerID, totalAmount, addressLine1, addressLine2, city, country], (err, result) => {
            if (err) {
                console.error('Error executing query:', err);
                reject(err);
            } else {
                resolve(result.insertId);  // Returns the new order ID
            }
        });
    });
};

//Gets all the orders from the Orders table
exports.getOrders = () => {
    return new Promise((resolve, reject) => {
        // SQL query to select all orders from the Orders table
        db.query('SELECT * FROM Orders', (err, results) => {
            if (err) {
                console.error('Error fetching orders:', err);
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

//Gets orders by a specific customer
exports.getOrdersByCustomer = (customerID) => {
    return new Promise((resolve, reject) => {
        // SQL query to select orders associated with a specific customer ID
        const query = 'SELECT * FROM Orders WHERE customerID = ?';
        db.query(query, [customerID], (err, results) => {
            if (err) {
                console.error('Error fetching orders by customer ID:', err);
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

//Updates the status of an existing order
exports.updateOrderStatus = (orderId, status) => {
    return new Promise((resolve, reject) => {
        // SQL query to update the status of a specific order
      const query = "UPDATE Orders SET status = ? WHERE orderID = ?";
      db.query(query, [status, orderId], (err, result) => {
        if (err) {
          console.error('Error updating order status:', err);
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  };
  