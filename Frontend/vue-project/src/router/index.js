// Import the necessary Vue Router functions
import { createRouter, createWebHistory } from 'vue-router';

// Import the views/pages that will be used for routing
import Login from "../views/pages/Login.vue"; // Login page
import Home from "../views/pages/Home.vue"; // Home page
import ProductDetails from '../views/pages/ProductDetails.vue'; // Product details page
import Cart from "../views/pages/Cart.vue"; // Shopping cart page
import Checkout from "../views/pages/Checkout.vue"; // Checkout page
import Register from "../views/pages/Register.vue"; // User registration page
import Orders from "../views/pages/Orders.vue"; // Orders page
import Contact from "../views/pages/ContactUs.vue"; // Contact Us page
import About from "../views/pages/About.vue"; // About Us page

const routes = [
    { path: "/login", component: Login }, // Route for login page
    { path: "/register", component: Register }, // Route for registration page
    { path: "/home", component: Home }, // Route for home page
    { path: '/products/:id', component: ProductDetails, props: true }, // Route for product details, accepts a dynamic product ID
    { path: "/cart", component: Cart }, // Route for shopping cart
    { path: "/checkout", component: Checkout }, // Route for checkout process
    { path: "/orders", component: Orders }, // Route for orders page
    { path: "/contactUs", component: Contact }, // Route for contact us page
    { path: "/aboutUs", component: About } // Route for about us page
];

// Create the router instance using the routes defined above
const router = createRouter({
    history: createWebHistory(), // Uses the HTML5 History API for navigation
    routes 
});

// Export the router instance to be used in the main application
export default router;
