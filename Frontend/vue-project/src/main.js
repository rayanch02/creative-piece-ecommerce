import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { useCartStore } from './stores/cartStore';

// Create a new Vue application instance
const app = createApp(App);

// Provide the cart store globally to the app's components
// This makes the `cartStore` accessible across all components using Vue's dependency injection
app.provide('cartStore', useCartStore());

// Integrate the router for navigation and routing between components/pages
app.use(router);

// Mount the application to the root element identified by `#app`
app.mount('#app');
