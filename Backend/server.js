// Import required modules
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Import and use routes
const productsRoutes = require('./app/routes/productsRoutes');
const customersRoutes = require('./app/routes/customersRoutes');
const ordersRoutes = require('./app/routes/ordersRoutes');

// Apply routes with the correct prefix
app.use('/api', productsRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/orders', ordersRoutes);

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});