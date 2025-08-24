//Import the database configuration
const db = require('../../database.js'); 

//Creating a new customer in the Customer table
const createUser = (username, email, hashedPassword, callback) => {
  db.query(
    'INSERT INTO Customer (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword],
    (error, results) => {
      if (error) {
        callback(error);
      } else {
        callback(null, results);
      }
    }
  );
};

//Finding the customer in the database by email
const findByEmail = (email, callback) => {
  db.query('SELECT * FROM Customer WHERE email = ?', [email], (error, results) => {
    if (error) {
      callback(error, null);
    } else {
      callback(null, results[0] ? results[0] : null);
    }
  });
};

//Store the customer's search history
const storeSearchHistory = (keyword, customerID) => {
  return new Promise((resolve, reject) => {
    if (!customerID) {
      // Log an error if the customerID is null, indicating the user may not be logged in
      console.error("customerID is null, indicating the user might not be logged in.");
      return reject(new Error("customerID cannot be null"));
    }
    // Query to insert the search term into the SearchHistory table
    const query = "INSERT INTO SearchHistory (keyword, customerID) VALUES (?, ?)";
    db.query(query, [keyword, customerID], (err, results) => {
      if (err) {
        console.error("Error storing search history:", err);
        reject(err);
      } else {
        resolve(results);
      }
    });
  });
};

//Gets all the customers from the table Customer
const getAllCustomers = () => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM Customer', (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};


module.exports = {
  createUser,
  findByEmail,
  storeSearchHistory,
  getAllCustomers,
};