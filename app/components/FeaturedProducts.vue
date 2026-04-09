<template>
  <div class="section-wrapper">
    <h4 class="section-title">In evidenza</h4>
      <div class="product-card-section">
        <ProductCard 
          v-for="product in paginatedFeaturedProducts" 
          :key="product.id" 
          :p="product" />
      </div>
      <Pagination
        v-model:previousPage="previousPage"
        v-model:currentPage="currentPage"
        v-model:nextPage="nextPage"
        :totalPages="totalPages" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import ProductCard from '@/components/ProductCard.vue';
import Pagination from '@/components/Pagination.vue';

interface Product {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  img: string;
  in_evidenza: number;
  quantita: number;
}

const products = ref<Product[]>([]);
const previousPage = ref(0);
const currentPage = ref(1);
const nextPage = ref(2);
const itemsPerPage = 4;

onMounted(async () => {
  try {
    console.log('FeaturedProducts: Fetching featured products from API');
    const response = await fetch('/api/products/featured');
    if (response.ok) {
      products.value = await response.json();
      console.log('FeaturedProducts: Featured products loaded:', products.value.length);
    } else {
      console.error('FeaturedProducts: Error loading products, status:', response.status);
    }
  } catch (error) {
    console.error('FeaturedProducts: Error loading products:', error);
  }
});

const totalPages = computed(() => Math.ceil(products.value.length / itemsPerPage));

const paginatedFeaturedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return products.value.slice(start, start + itemsPerPage);
});
</script>