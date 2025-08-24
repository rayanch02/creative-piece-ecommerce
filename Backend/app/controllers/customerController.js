// Import dependencies
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const customerModel = require('../models/customerModel'); 

//Register a new customer
exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    // Check if the email already exists in the database
    customerModel.findByEmail(email, async (error, user) => {
        if (user) {
            return res.status(400).json({ message: "Email already exists." });
        }
        if (error) {
            return res.status(500).json({ message: "Error accessing the database.", error });
        }

        // Hash the user's password with a salt round of 10
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user in the database
        customerModel.createUser(username, email, hashedPassword, (error, results) => {
            if (error) {
                return res.status(500).json({ message: "Error creating the user.", error });
            }
            res.status(201).json({ message: "User created successfully!" });
        });
    });
};

//Customer login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  // Find the user by email
  customerModel.findByEmail(email, async (error, user) => {
    if (error) {
      return res.status(500).json({ message: "Server error", error });
    }
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // Compare the provided password with the hashed password stored in the database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate a JWT token using the customer's ID and username
    const token = jwt.sign(
      { customerID: user.customerID, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Return the generated token and user details
    res.json({ token, username: user.username, customerID: user.customerID });
  });
};

//Stores the customers search
exports.storeSearchHistory = async (req, res) => {
  const keyword = req.body.term;
  const customerID = req.user.customerID;

  try {
     // Save the search term to the customer's history
    await customerModel.storeSearchHistory(keyword, customerID);
    res.send({ message: "Search history stored successfully" });
  } catch (error) {
    console.error('Error storing search history:', error);
    res.status(500).send({ error: "Error storing search history" });
  }
};

//Retrieve all customers from the database
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await customerModel.getAllCustomers();
    res.json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
};
