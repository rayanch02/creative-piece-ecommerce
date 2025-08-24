<template>
  <div class="orders-container container mt-4">
    <h1>Your Orders</h1>
    <!-- Display orders if available -->
    <div v-if="orders.length" class="row">
      <div v-for="order in orders" :key="order.orderID" class="col-md-6 col-lg-4 mb-4">
        <div class="card">
          <div class="card-body">
            <!-- Order details such as ID, total amount, and status -->
            <h5 class="card-title">Order ID: {{ order.orderID }}</h5>
            <p class="card-text">Total: ${{ order.totalAmount }}</p>
            <p class="card-text status-text" :class="{'text-success': order.status === 'Completed', 'text-muted': order.status !== 'Completed'}">
              Status: {{ order.status }}
            </p>
            <!-- Button to confirm receipt if the order is not completed -->
            <button v-if="order.status !== 'Completed'" @click="confirmOrder(order)" class="btn btn-primary">Confirm Receipt</button>
          </div>
        </div>
      </div>
    </div>
    <!-- Display guest message if no orders exist -->
    <div v-else class="alert alert-info">{{ guestMessage }}</div>
  </div>
</template>

<script>
  import axios from 'axios';

  export default {
    data() {
      return {
        orders: [], // Array to store the fetched orders
        guestMessage: 'Guests cannot place orders.' // Message for guests without orders
      };
    },
    methods: {
      // Fetches the orders for the logged-in user
      async fetchOrders() {
        const customerID = localStorage.getItem('customerID'); // Get the customer ID from local storage
        if (!customerID) {
          // If no customer ID is found, clear orders and show a guest message
          this.orders = [];
          this.guestMessage = 'Guests cannot place orders.';
          return;
        }
        try {
          // Fetch orders from the backend based on the customer ID
          const response = await axios.get(`http://localhost:5000/api/orders/${customerID}`);
          this.orders = response.data.map(order => ({
            ...order,
            status: order.status || 'Not completed' // Default status if missing
          }));
        } catch (error) {
          console.error('Error fetching orders:', error);
          this.orders = []; // Clear orders on error
        }
      },
      // Confirm receipt of an order and update its status to "Completed"
      confirmOrder(order) {
        if (confirm("Do you confirm that you received the order?")) {
          axios.patch(`http://localhost:5000/api/orders/${order.orderID}/status`, { status: 'Completed' })
            .then(() => {
              order.status = 'Completed'; // Update status locally upon success
            })
            .catch(error => {
              console.error('Failed to update order status:', error);
            });
        }
      }
    },
    created() {
      // Fetch orders when the component is created
      this.fetchOrders();
    },
    watch: {
      // Refetch orders when the route changes
      '$route': function () {
        this.fetchOrders();
      },
      // Refetch orders when the customer ID changes
      customerID() {
        this.fetchOrders();
      }
    }
  };
</script>

<style scoped>
.orders-container {
  padding-top: 20px;
}

.card {
  border: 1px solid #ccc;
  transition: box-shadow 0.3s;
}

.card:hover {
  box-shadow: 0 0 11px rgba(33, 33, 33, .2);
}

.status-text.text-success {
  font-weight: bold;
}

.status-text.text-muted {
  color: #bbb;
}
</style>
