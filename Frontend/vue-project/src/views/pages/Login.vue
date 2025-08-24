<template>
  <div class="container mt-5">
    <!-- Title and form structure -->
    <h2 class="mb-3">Login</h2>
    <form @submit.prevent="login" class="border p-4 shadow-sm">
      <!-- Email input field -->
      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input v-model="email" type="email" id="email" class="form-control" placeholder="Email" required>
      </div>
      <!-- Password input field -->
      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input v-model="password" type="password" id="password" class="form-control" placeholder="Password" required>
      </div>
      <!-- Submit button -->
      <button type="submit" class="btn btn-primary">Login</button>
    </form>
    <!-- Display error message if login fails -->
    <p v-if="errorMessage" class="error mt-3">{{ errorMessage }}</p>
    <!-- Link to the registration page -->
    <router-link to="/register" class="d-block mt-3">Create an account</router-link>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: '', // Stores the user's input email
      password: '', // Stores the user's input password
      errorMessage: '', // Holds any error message from a failed login attempt
    };
  },
  methods: {
    // Handles the login process by sending a POST request
    async login() {
      try {
        // API call to the login endpoint with user-provided credentials
        const response = await axios.post('http://localhost:5000/api/customers/login', {
          email: this.email,
          password: this.password,
        });
        console.log(response.data); // Logs the response data structure for debugging
        
        // If all expected credentials are present in the response, store them locally and navigate to the home page
        if (response.data.token && response.data.username && response.data.customerID) {
          localStorage.setItem('userToken', response.data.token);
          localStorage.setItem('username', response.data.username);
          localStorage.setItem('customerID', response.data.customerID);
          alert(`Login successful as ${response.data.username}`);
          this.$router.push('/home'); // Redirect to home
        } else {
          // Error message if essential credentials are missing
          this.errorMessage = "Login failed. Missing credentials in the response: " + JSON.stringify(response.data);
        }
      } catch (error) {
        // Set error message based on server response or use a fallback
        this.errorMessage = error.response?.data?.message || "An error occurred during login.";
        console.error("Login error response:", error.response);
      }
    }
  },
};
</script>

<style scoped>
.error {
  color: red;
}
</style>
