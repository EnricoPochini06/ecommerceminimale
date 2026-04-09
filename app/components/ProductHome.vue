<template>
  <div class="section-wrapper">
    <h4 class="section-title">Ultimi Prodotti</h4>
    <div v-if="isLoading">Loading...</div>
    <div v-else class="product-card-section mx-10 ">
      <ProductCard 
        v-for="product in paginatedProducts" 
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

const isLoading = ref(true);

interface Product {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  img: string;
  in_evidenza: number;
  quantita: number;
}

const products = ref< Product[]>([]);
const previousPage = ref(0);
const currentPage = ref(1);
const nextPage = ref(2);
const itemsPerPage = 8;

onMounted(async () => {
  try {
    console.log('AllProducts: Fetching products from API');
    const response = await fetch('/api/products');
    if (response.ok) {
      products.value = await response.json();
      console.log('AllProducts: Products loaded:', products.value.length);
      isLoading.value = false;
    } else {
      console.error('AllProducts: Error loading products, status:', response.status);
      isLoading.value = false;
    }
  } catch (error) {
    console.error('AllProducts: Error loading products:', error);
    isLoading.value = false;
  }
});

const totalPages = computed(() => Math.ceil(products.value.length / itemsPerPage));

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return products.value.slice(start, start + itemsPerPage);
});
</script>