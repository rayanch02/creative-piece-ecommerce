// Import reactive and toRefs utilities from Vue
import { reactive, toRefs } from 'vue';

// Function to define the cart store using reactive state
export const useCartStore = () => {
  // Initial state definition using reactive object
  const state = reactive({
    cartItems: [], // Array to store items in the cart
    total: 0, // Variable to keep track of the total cart value
  });

  // Function to add a product to the cart
  const addToCart = (product) => {
    // Check if the product already exists in the cart
    const existingProduct = state.cartItems.find(item => item.productID === product.productID);
    if (existingProduct) {
      // If it exists, increase the quantity
      existingProduct.quantity += 1;
    } else {
      // If not, add it to the cart with an initial quantity of 1
      state.cartItems.push({ ...product, quantity: 1 });
    }
    updateTotal(); // Update the total cart value
  };

  // Function to increase the quantity of a product in the cart
  const increaseQuantity = (productID) => {
    const product = state.cartItems.find(item => item.productID === productID);
    if (product && product.quantity > 0) {
      product.quantity += 1; // Increment quantity
    }
    updateTotal(); // Update the total cart value
  };

  // Function to decrease the quantity of a product in the cart
  const decreaseQuantity = (productID) => {
    const product = state.cartItems.find(item => item.productID === productID);
    if (product && product.quantity > 1) {
      // Decrease quantity but ensure it does not fall below 1
      product.quantity -= 1;
    }
    updateTotal(); // Update the total cart value
  };

  // Function to clear all items in the cart
  const clearCart = () => {
    state.cartItems.length = 0; // Clear the array
    updateTotal(); // Reset the total cart value
  };

  // Function to update the total cart value based on the items and their quantities
  const updateTotal = () => {
    state.total = state.cartItems.reduce((acc, item) => acc + (item.prodPrice * item.quantity), 0);
  };

  // Function to update the selected size of a product in the cart
  const updateItemSize = (productID, newSize) => {
    const item = state.cartItems.find(item => item.productID === productID);
    if (item) {
      item.selectedSize = newSize; // Update the selected size
    }
  };

  return {
    ...toRefs(state), // Convert reactive state properties to refs for easy component binding
    addToCart, // Function to add a product to the cart
    increaseQuantity, // Function to increase product quantity
    decreaseQuantity, // Function to decrease product quantity
    clearCart, // Function to clear the entire cart
    updateItemSize, // Function to change the product size
  };
};
