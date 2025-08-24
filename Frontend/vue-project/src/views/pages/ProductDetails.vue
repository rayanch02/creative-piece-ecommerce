<template>
  <div v-if="product" class="product-details container mt-4">
    <!-- Display the main product information -->
    <h1>{{ product.prodName }}</h1>
    <img :src="product.prodImg" alt="Product Image" class="img-fluid rounded-start mb-3" style="width: 100%; object-fit: contain; height: 350px;">
    <p>{{ product.prodDesc }}</p>
    <p>Price: ${{ product.prodPrice }}</p>
    <!-- Dropdown to select a size -->
    <div class="mb-3">
      <label for="sizeSelect" class="form-label">Select size:</label>
      <select v-model="selectedSize" id="sizeSelect" class="form-select">
        <option disabled value="">Select size</option>
        <option v-for="size in sizes" :key="size">{{ size }}</option>
      </select>
    </div>
    <!-- Button to add the product to the cart -->
    <button @click="addToCart" class="btn btn-primary">Add to Cart</button>
    
    <!-- Recommendations Section -->
    <div v-if="recommendations && recommendations.length" class="recommendations-section mt-5">
      <h2>You may also like:</h2>
      <!-- Display a list of recommended products -->
      <div class="row">
        <div v-for="recommendation in recommendations" :key="recommendation.productID" class="col-md-4">
          <div class="card mb-4">
            <img :src="recommendation.prodImg" :alt="recommendation.prodName" class="card-img-top" style="height: 200px; object-fit: contain;">
            <div class="card-body">
              <h5 class="card-title">{{ recommendation.prodName }}</h5>
              <p class="card-text">Price: ${{ recommendation.prodPrice }}</p>
              <router-link :to="`/products/${recommendation.productID}`" class="btn btn-secondary">View Details</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- Loading message if the product is not yet available -->
  <div v-else>
    Loading product details...
  </div>
</template>

<script>
  import { inject, onMounted, ref, watch } from 'vue';
  import axios from 'axios';
  import { useRoute } from 'vue-router';
  
  export default {
    setup() {
      const product = ref(null); // Holds the main product details
      const recommendations = ref([]); // List of recommended products
      const selectedSize = ref(''); // Stores the selected size of the product
      const sizes = ref(['XS', 'S', 'M', 'L', 'XL', 'XXL']); // List of available sizes
      const cartStore = inject('cartStore'); // Access to a shared cart store
      const route = useRoute(); // Access to the current route
  
      // Fetches the main product details and recommendations based on user authentication
      const fetchProductAndRecommendations = async () => {
        const productId = route.params.id;
        try {
          // Fetch the main product details
          const productResponse = await axios.get(`http://localhost:5000/api/products/${productId}`);
          product.value = {
            ...productResponse.data,
            prodImg: `/images/${productResponse.data.prodImg}` // Adjust image path
          };
        } catch (error) {
          console.error('Error fetching product:', error);
        }
  
        // Fetch recommendations if a user token is present
        if (localStorage.getItem('userToken')) {
          try {
            const recommendationsResponse = await axios.get(`http://localhost:5000/api/recommendations`, {
              headers: { 'Authorization': `Bearer ${localStorage.getItem('userToken')}` }
            });
            recommendations.value = recommendationsResponse.data.map(item => ({
              ...item,
              prodImg: `/images/${item.prodImg}` // Adjust image path for recommendations
            }));
          } catch (error) {
            console.error('Error fetching recommendations:', error);
          }
        }
      };
  
      // Initially fetches product details and recommendations on component mount
      onMounted(fetchProductAndRecommendations);
  
      // Refetch the product details when the route parameters change (e.g., different product ID)
      watch(() => route.params.id, () => {
        fetchProductAndRecommendations();
      });
  
      // Adds the product to the cart with the selected size
      const addToCart = () => {
        if (!selectedSize.value) {
          alert('Please select a size.');
          return;
        }
        const productToAdd = { ...product.value, selectedSize: selectedSize.value };
        cartStore.addToCart(productToAdd);
        alert('Added to cart!');
      };
  
      return {
        product,
        recommendations,
        selectedSize,
        sizes,
        addToCart,
      };
    },
  };
  </script>
  

<style scoped>
@import 'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css';

.product-details {
  padding-top: 20px; 
}

.card-img-top {
  width: 100%;
  object-fit: contain; /* Ensures image is fully visible */
  height: 200px; 
}

.recommendations-section {
  margin-top: 40px; /* Adds spacing above the recommendations section */
}
</style>
