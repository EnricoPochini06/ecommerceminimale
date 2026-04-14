<template>
  <SearchBarFull />
  <Breadcrumbs :items="breadcrumbs" />
  <div class="section-wrapper">
    <div v-if="searchTerm.length > 0" >
      <h1 class="section-title">Risultati ricerca</h1>
      <p class="mb-4 text-gray-600">Ricerca: "{{ searchTerm }}"</p>
    </div>

    <div v-if="filteredProducts.length === 0" class="loading-message">
      Nessun prodotto trovato per questa ricerca.
    </div>
    <div v-else class="product-card-section">
      <ProductCard
        v-for="product in paginatedProducts"
        :key="product.id"
        :p="product"
      />
    </div>

    <Pagination
      v-model:previousPage="previousPage"
      v-model:currentPage="currentPage"
      v-model:nextPage="nextPage"
      :totalPages="totalPages"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useFetch } from '#imports';

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Prodotti' }
];

interface Product {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  img: string;
  in_evidenza: number;
  quantita: number;
  fornitore_id: number;
}

const route = useRoute();
const searchTerm = computed(() => String(route.query.q ?? '').trim());

const previousPage = ref(0);
const currentPage = ref(1);
const nextPage = ref(2);
const itemsPerPage = 4;

const allProducts = ref<Product[]>([]);

onMounted(async () => {
  try {
    const response = await fetch('/api/products');
    if (response.ok) {
      allProducts.value = await response.json();
    } else {
      console.error('Errore nel caricamento dei prodotti, status:', response.status);
    }
  } catch (error) {
    console.error('Errore nel caricamento dei prodotti:', error);
  }
});

const filteredProducts = computed(() => {
  if (!searchTerm.value) {
    return allProducts.value;
  }
  return allProducts.value.filter((product) => 
    product.nome.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
    product.descrizione.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / itemsPerPage));

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredProducts.value.slice(start, end);
});
</script>