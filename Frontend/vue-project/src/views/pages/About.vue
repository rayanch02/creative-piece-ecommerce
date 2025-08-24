<template>
    <div class="about-page container py-5">
      <!-- Welcome Section -->
      <div class="row mb-4">
        <div class="col text-center">
          <h1 class="display-4 mb-3">Welcome to Touch and Go Jerseys</h1>
          <p class="lead">Your ultimate destination for authentic football jerseys and gear!</p>
        </div>
      </div>
  
      <!-- About Us Section -->
      <div class="row mb-5">
        <div class="col-lg-8 mx-auto">
          <h2>About Us</h2>
          <p>
            We are dedicated to providing the best quality football jerseys to our customers. Our collection features a wide range of jerseys for clubs from various leagues, sourced from trusted suppliers. Whether you're a fan or a player, we've got you covered.
          </p>
          <p>
            To place orders and proceed to checkout, make sure you're logged in. Once logged in, you can explore our exclusive features on the website just for you.
          </p>
        </div>
      </div>
  
      <!-- Mission Statement Section -->
      <div class="row mb-5">
        <div class="col-lg-8 mx-auto">
          <h2>Our Mission</h2>
          <p>
            Our mission is to bring the excitement of the beautiful game to every football fan around the world. We believe in delivering the best jerseys, gear, and merchandise that reflect your love for your favorite teams and players for affordable prices.
          </p>
        </div>
      </div>
  
      <!-- History Section -->
      <div class="row mb-5">
        <div class="col-lg-8 mx-auto">
          <h2>Our History</h2>
          <p>
            Established in 2024, we started as a small, passionate team of football enthusiasts with a vision to provide an online platform for fans to easily find the best jerseys. Since then, we have grown into a global store serving thousands of customers worldwide.
          </p>
        </div>
      </div>
  
      <!-- Testimonials Section -->
      <div class="row mb-5">
        <div class="col-lg-8 mx-auto">
          <h2>Customer Testimonials</h2>
          <ul>
            <li>"Fantastic quality and quick delivery. I will definitely buy from them again!" – <em>John D.</em></li>
            <li>"Best place to find authentic jerseys at reasonable prices." – <em>Samantha R.</em></li>
            <li>"I love the exclusive offers for members. Highly recommend!" – <em>David P.</em></li>
          </ul>
        </div>
      </div>
  
      <!-- Authentication Reminder Section -->
      <div class="row">
        <div class="col-lg-6 mx-auto">
          <div class="alert alert-info" role="alert">
            <strong>Note:</strong> Only logged-in users can place orders and complete checkout. Please <a href="/login" class="alert-link">log in</a> or <a href="/register" class="alert-link">register</a> to start shopping.
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AboutPage'
  };
  </script>
  
  <style scoped>
  .about-page {
    background-color: #f9f9f9;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 40px;
  }
  
  h1, h2 {
    color: #343a40;
  }
  
  p, li {
    color: #495057;
  }
  
  ul {
    list-style-type: disc;
    padding-left: 20px;
  }
  
  .alert {
    font-size: 1.1em;
  }
  </style>
  