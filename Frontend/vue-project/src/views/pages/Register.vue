<template>
  <div class="container mt-5">
    <!-- Form title -->
    <h1 class="mb-3">Create Account</h1>
    <!-- Registration form -->
    <form @submit.prevent="register" class="border p-4 shadow-sm">
      <div class="mb-3">
        <label for="username" class="form-label">Username</label>
        <input v-model="username" type="text" id="username" class="form-control" placeholder="Username" required>
      </div>
      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input v-model="email" type="email" id="email" class="form-control" placeholder="Email" required>
      </div>
      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input v-model="password" type="password" id="password" class="form-control" placeholder="Password" required>
      </div>
      <!-- Submit button for registration -->
      <button type="submit" class="btn btn-primary">Register</button>
    </form>
    <!-- Error message display -->
    <p v-if="errorMessage" class="error text-danger mt-3">{{ errorMessage }}</p>
    <!-- Success message display -->
    <p v-if="successMessage" class="success text-success mt-3">{{ successMessage }}</p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      username: '', // Stores the entered username
      email: '', // Stores the entered email
      password: '', // Stores the entered password
      errorMessage: '', // Displays error messages from registration failures
      successMessage: '', // Displays success messages upon successful registration
    };
  },
  methods: {
    // Function to handle user registration
    async register() {
      this.errorMessage = '';
      this.successMessage = '';
      try {
        // Makes a request to the backend API to register the user
        const response = await axios.post('http://localhost:5000/api/customers/register', {
          username: this.username,
          email: this.email,
          password: this.password,
        });
        // Display success message and redirect to login after 2 seconds
        this.successMessage = response.data.message;
        setTimeout(() => this.$router.push('/login'), 2000);
      } catch (error) {
        this.errorMessage = error.response.data.message;
      }
    },
  },
};
</script>

<style scoped>
.error {
  color: red; 
}
.success {
  color: green; 
}
</style>
