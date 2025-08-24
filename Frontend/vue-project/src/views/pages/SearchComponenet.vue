<template>
  <div>
    <!-- Search Funtionn -->
    <input type="text" v-model="searchTerm" placeholder="Search products...">
    <button @click="performSearch">Search</button>
  </div>
</template>

<script>
import axios from 'axios';
import { ref } from 'vue';

export default {
  setup() {
    const searchTerm = ref('');

    const performSearch = async () => {
      try {
        // Send the search term to the backend search endpoint
        const response = await axios.get(`/api/products/search?term=${searchTerm.value}`);
        // Handle the search results here, like updating a list of products
        
        // Optionally, store the search term in the search history
        await axios.post('/api/search-history', {
          keyword: searchTerm.value
        }, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('userToken')}` }
        });
      } catch (error) {
        console.error('Search failed:', error);
      }
    };

    return { searchTerm, performSearch };
  },
};
</script>
