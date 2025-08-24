<template>
  <div class="container mt-4">
    <h2>Your Shopping Cart</h2>
    <!-- Display the cart items if there are any -->
    <div v-if="cartItems.length > 0">
      <ul class="list-group mb-3">
        <!-- Loop through cart items and render each item -->
        <li v-for="item in cartItems" :key="item.productID" class="list-group-item d-flex justify-content-between lh-sm">
          <div>
            <!-- Display product name and selected size -->
            <h6 class="my-0">{{ item.prodName }} (Size: {{ item.selectedSize }})</h6>
            <!-- Display the quantity of the current item -->
            <small class="text-muted">Quantity: {{ item.quantity }}</small>
          </div>
          <!-- Display the product price -->
          <span class="text-muted">$ {{ item.prodPrice }}</span>
          <div class="btn-group" role="group" aria-label="Quantity controls">
            <!-- Buttons to increase or decrease the product quantity -->
            <button @click="decreaseQuantity(item.productID)" class="btn btn-secondary">-</button>
            <button @click="increaseQuantity(item.productID)" class="btn btn-secondary">+</button>
          </div>
        </li>
      </ul>
      <!-- Display the total price and buttons for clearing the cart or checking out -->
      <div class="d-flex justify-content-between align-items-center">
        <!-- Display the total amount of the cart -->
        <span>Total: ${{ total }}</span>
        <div>
          <!-- Button to clear all items from the cart -->
          <button @click="clearCart" class="btn btn-warning">Clear Cart</button>
          <!-- Button to proceed to checkout -->
          <button @click="proceedToCheckout" class="btn btn-primary">Proceed to Checkout</button>
        </div>
      </div>
    </div>
    <!-- If the cart is empty, display a message and provide a link to continue shopping -->
    <div v-else>
      <p>Your cart is empty.</p>
      <!-- Button that links to the home page for continued shopping -->
      <router-link to="/home" class="btn btn-primary">Continue Shopping</router-link> 
    </div>
  </div>
</template>

<script>
// Import necessary functions from Vue
import { inject, getCurrentInstance } from 'vue';

export default {
  setup() {
    // Inject the cartStore dependency to access cart functions and state
    const cartStore = inject('cartStore');
    // Get the router instance for navigation purposes
    const router = getCurrentInstance().appContext.config.globalProperties.$router;

    // Function to handle the checkout process
    const proceedToCheckout = () => {
      // Check if the user is logged in (using a token in localStorage)
      if (!localStorage.getItem('userToken')) {
        alert('Please log in to proceed to checkout.');
        router.push('/login'); 
      } else {
        router.push('/checkout'); 
      }
    };

    // Return the cart state and methods for binding to the template
    return {
      cartItems: cartStore.cartItems, // Cart items
      total: cartStore.total, // Total cart amount
      increaseQuantity: cartStore.increaseQuantity, // Increase item quantity
      decreaseQuantity: cartStore.decreaseQuantity, // Decrease item quantity
      clearCart: cartStore.clearCart, // Clear the entire cart
      proceedToCheckout, // Proceed to checkout function
    };
  },
};
</script>

<!-- Scoped styles specific to this component -->
<style scoped>
.list-group-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.btn-group {
  flex-shrink: 0; /* Prevents the button group from shrinking */
}
</style>
