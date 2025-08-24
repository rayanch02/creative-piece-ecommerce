// Import the JSON Web Token (JWT) library
const jwt = require('jsonwebtoken');

//Middleware function to verify the provided JWT token
const verifyToken = (req, res, next) => {
    // Extract the token from the Authorization header
    const token = req.headers.authorization?.split(' ')[1]; // "Bearer TOKEN_HERE"

    if (!token) {
        return res.status(403).json({ message: "A token is required for authentication" });
    }

    try {
        // Verify the token using the secret stored in the environment variables
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
    } catch (err) {
        return res.status(401).json({ message: "Invalid Token" });
    }
    next();
};

// Export the middleware function for use in other parts of the application
module.exports = verifyToken;
