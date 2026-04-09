<template>
  <div class="section-wrapper">
    <h4 class="section-title">Prodotti del fornitore</h4>
    <div v-if="isLoading">Loading...</div>
    <div v-else class="product-card-section">
      <ProductCard 
        v-for="product in paginatedProducts" 
        :key="product.id" 
        :p="product" />
    </div>
    <Pagination
      v-if="totalPages > 1"
      v-model:previousPage="previousPage"
      v-model:currentPage="currentPage"
      v-model:nextPage="nextPage"
      :totalPages="totalPages" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const fornitoreId = route.params.id;

const isLoading = ref(true);

interface Product {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: string;
  img: string;
  in_evidenza: number;
  quantita: number;
  fornitore_id: number;
  indirizzo: string;
  telefono: string;
}

const products = ref<Product[]>([]);

const previousPage = ref(0);
const currentPage = ref(1);
const nextPage = ref(2);
const itemsPerPage = 8;

onMounted(async () => {
  try {
    const response = await fetch(`/api/products/fornitore/${fornitoreId}`);

    if (response.ok) {
      const data = await response.json();

      if (Array.isArray(data)) {
        products.value = data;
      } else {
        products.value = [data];
      }
    } else {
      console.error('Error loading products:', response.status);
    }
  } catch (error) {
    console.error('Error loading products:', error);
  } finally {
    isLoading.value = false;
  }
});

const totalPages = computed(() => Math.ceil(products.value.length / itemsPerPage));

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return products.value.slice(start, start + itemsPerPage);
});
</script>