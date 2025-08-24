<template>
  <div class="home-container container mt-4">
    <!-- Search bar and filter by league -->
    <div class="search-bar form-group">
      <input type="text" v-model="searchTerm" placeholder="Search products..." @keyup.enter="performSearch" class="form-control">
      <!-- Dropdown to select a league -->
      <select v-model="selectedLeague" @change="fetchProducts" class="form-control mt-2">
        <option value="">All Leagues</option>
        <option value="England">England</option>
        <option value="Spain">Spain</option>
        <option value="Italy">Italy</option>
        <option value="Germany">Germany</option>
        <option value="France">France</option>
      </select>
      <!-- Button to trigger a search -->
      <button @click="performSearch" class="btn btn-primary mt-2">Search</button>
    </div>
    <h1>Product List</h1>
    <div class="row">
      <!-- Loop through displayed products and render their details -->
      <div v-for="product in displayedProducts" :key="product.productID" class="col-md-4 mb-4">
        <div class="card h-100">
          <!-- Product image with a fallback style if the image isn't available -->
          <img :src="`${product.prodImg}`" :alt="product.prodName" class="card-img-top" style="height: 200px; object-fit: contain; width: 100%;">
          <div class="card-body">
            <!-- Product name and price -->
            <h5 class="card-title">{{ product.prodName }}</h5>
            <p class="card-text">Price: ${{ product.prodPrice }}</p>
            <!-- Link to product details page -->
            <router-link :to="`/products/${product.productID}`" class="btn btn-secondary">View Details</router-link>
            <!-- Out-of-stock message -->
            <p v-if="product.quantity === 0" class="text-danger font-weight-bold mt-2">Out of Stock</p>
          </div>
        </div>
      </div>
    </div>
    <!-- Pagination controls -->
    <nav aria-label="Page navigation">
      <ul class="pagination">
        <!-- Generate page buttons -->
        <li class="page-item" v-for="page in totalPages" :key="page">
          <button class="page-link" @click="changePage(page)">{{ page }}</button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
  // Import Axios for making API requests
  import axios from 'axios';
  
  export default {
    data() {
      return {
        products: [], // Array to hold the fetched products
        searchTerm: '', // Search term for filtering products
        currentPage: 1, // Current page for pagination
        pageSize: 12, // Number of products per page
        selectedLeague: '' // League filter selection
      };
    },
    computed: {
      // Calculate the subset of products to display based on the current page and page size
      displayedProducts() {
        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;
        return this.products.slice(start, end);
      },
      // Calculate the total number of pages needed for pagination
      totalPages() {
        return Math.ceil(this.products.length / this.pageSize);
      }
    },
    methods: {
      // Fetch products from the server based on search and league filters
      fetchProducts() {
        let url = 'http://localhost:5000/api/products';
        const params = {
          league: this.selectedLeague,
          term: this.searchTerm
        };
        axios.get(url, { params })
          .then(response => {
            // Map and modify the image paths if necessary
            this.products = response.data.map(product => ({
              ...product,
              prodImg: `/images/${product.prodImg}`
            }));
            // Store search history if a search term was provided
            if (this.searchTerm) {
              this.storeSearchHistory();
            }
          })
          .catch(error => {
            console.error('Error fetching products:', error);
          });
      },
      // Store search history on the server
      storeSearchHistory() {
        const url = 'http://localhost:5000/api/customers/store-search';
        const token = localStorage.getItem('userToken'); // Retrieve the token from localStorage
        axios.post(url, { term: this.searchTerm }, {
          headers: {
            'Authorization': `Bearer ${token}` // Use the token in Authorization header
          }
        })
        .then(response => console.log('Search history stored:', response))
        .catch(error => console.error('Failed to store search history:', error));
      },
      // Perform search and reset to the first page
      performSearch() {
        this.currentPage = 1;
        this.fetchProducts();
      },
      // Change the current page and update the displayed products
      changePage(page) {
        this.currentPage = page;
        this.fetchProducts();
      }
    },
    // Fetch products when the component is mounted
    mounted() {
      this.fetchProducts();
    }
  };
</script>

<style scoped>
@import 'https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css';

.home-container {
  padding-top: 20px;
}

.card-img-top {
  width: 100%;
  height: 15vw;
  object-fit: cover;
}

.product-item {
  margin-bottom: 20px;
}

.recommendations-section {
  margin-top: 40px;
}
</style>
