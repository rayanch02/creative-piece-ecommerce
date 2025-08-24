<template>
  <div class="checkout-page container my-5">
    <h1 class="display-4 text-center mb-4">Checkout</h1>
    <form @submit.prevent="submitOrder" class="checkout-form p-4 shadow bg-white rounded">
      <!-- Shipping Addresss Section -->
      <div class="mb-3">
        <label for="address1" class="form-label">Address Line 1:</label>
        <input id="address1" v-model="addressLine1" class="form-control" required>
      </div>
      <div class="mb-3">
        <label for="address2" class="form-label">Address Line 2:</label>
        <input id="address2" v-model="addressLine2" class="form-control">
      </div>
      <div class="mb-3">
        <label for="city" class="form-label">City:</label>
        <input id="city" v-model="city" class="form-control" required>
      </div>
      <div class="mb-3">
        <label for="country" class="form-label">Country:</label>
        <input id="country" v-model="country" class="form-control" required>
      </div>

      <!-- Payment Method Section -->
      <div class="mb-4">
        <h4>Payment Method</h4>
        <div class="form-check">
          <input type="radio" id="cod" class="form-check-input" checked>
          <label for="cod" class="form-check-label">Cash on Delivery</label>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="order-summary mb-4 p-3 bg-light rounded">
        <h5>Order Summary</h5>
        <p>Total Amount: <strong>${{ totalAmount }}</strong></p>
      </div>

      <button type="submit" class="btn btn-success btn-lg w-100">Place Order</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';
import { inject } from 'vue';

export default {
  data() {
    return {
      customerID: localStorage.getItem('customerID'), // Fetch the customerID right when data function initializes
      addressLine1: '',
      addressLine2: '',
      city: '',
      country: '',
      totalAmount: 0 
    };
  },

  mounted() {
    const cartStore = inject('cartStore');
    this.totalAmount = cartStore.total; // Update totalAmount based on cartStore's total

    if (!this.customerID) {
      alert("You are not logged in. Please log in to place an order.");
      this.$router.push('/login');
    }
  },
  
  methods: {
    async submitOrder() { // After user submits return order details
      const orderDetails = {
        customerID: this.customerID,
        totalAmount: this.totalAmount,
        addressLine1: this.addressLine1,
        addressLine2: this.addressLine2,
        city: this.city,
        country: this.country
      };

      try {
        const response = await axios.post('http://localhost:5000/api/orders', orderDetails); // Shows the order is placed
        alert('Order placed successfully!');
        this.$router.push('/orders');
      } catch (error) {
        console.error('Error placing order:', error);
      }
    }
  },
};
</script>

<style scoped>
.checkout-page {
  max-width: 600px;
  margin: auto;
}

.checkout-form {
  background-color: #f9f9f9;
}

.form-label {
  font-weight: bold;
}

.order-summary {
  border-left: 4px solid #198754;
}

h1, h4, h5 {
  color: #343a40;
}

.btn-success {
  background-color: #198754;
  border: none;
}

.btn-success:hover {
  background-color: #157a45;
}
</style>
