<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark" style="background-color: #004225;">
      <div class="container-fluid">
        <!-- Brand Logo -->
        <router-link class="navbar-brand" to="/">
          <img src="/images/Logo_2024.webp" alt="My Shop Logo" class="shop-logo">
        </router-link>

        <!-- Hamburger Menu Button -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Collapsible Navigation Menu -->
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/home">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/orders">Orders</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/contactUs">Contact us</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/aboutUs">About us</router-link>
            </li>
            <li class="nav-item" v-if="isLoggedIn">
              <button @click="logout" class="btn btn-danger">Logout</button>
            </li>
          </ul>
        </div>

        <!-- Far-right Cart and Login/Account Icons -->
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link class="nav-link" to="/cart">
              <img src="/images/icon_cart.png" alt="Cart" class="icon">
            </router-link>
          </li>
          <li class="nav-item" v-if="!isLoggedIn">
            <router-link class="nav-link" to="/login">
              <img src="/images/icon_login.png" alt="Login" class="icon">
            </router-link>
          </li>
        </ul>
      </div>
    </nav>
    
    <router-view></router-view>
    
    <div class="logged-in-status">
      Logged in as: {{ username }}
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      customers: [],
      cart: [],
      total: 0,
      isLoggedIn: false,
      username: 'Guest',
    };
  },
  methods: {
    checkLoginStatus() {
      const token = localStorage.getItem('userToken'); // Gets the user token of the logged in user
      const username = localStorage.getItem('username'); //Gets the username from local storage
      this.isLoggedIn = !!token; 
      this.username = username || 'Guest';
    },
    logout() {
      // Remove user details from local storage if user logs out
      localStorage.removeItem('userToken'); 
      localStorage.removeItem('username');
      localStorage.removeItem('customerID');
      this.checkLoginStatus();
      this.$router.push('/login');
    },
  },
  watch: {
    '$route': 'checkLoginStatus'
  },
  created() {
    this.checkLoginStatus();
  },
  mounted() {
    this.checkLoginStatus(); 
    if (this.isLoggedIn) {
      this.$router.push('/home'); // If user logs in redirect to home page 
    }
    axios.get('http://localhost:5000/api/customers')
      .then(response => {
        this.customers = response.data;
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  },
};
</script>

<style scoped>
.logged-in-status {
  color: white;
  padding: 10px;
  text-align: center;
  background-color: #004225;
}

.shop-logo {
  height: 40px;
  width: auto;
}

.icon {
  height: 24px;
  width: 24px;
  margin-left: 8px;
}

.navbar-nav {
  display: flex;
  align-items: center;
}
</style>
