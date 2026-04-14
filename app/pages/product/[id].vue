<template>
  <div>
    <Breadcrumbs :items="breadcrumbs" />
    <div class="product-detail">
      <div v-if="product" class="product-content">
        <!-- Immagine del prodotto -->
        <div class="product-image">
          <ProductImageZoom :src="product.img" :alt="product.nome" />
        </div>
        
        <!-- Dettagli del prodotto -->
        <div class="product-info">
          <h1 class="product-title">{{ product.nome }}</h1>
          <Divisorio />
          <p class="product-price">€{{ product.prezzo }}</p>
          <p class="product-quantity">Disponibilità: {{ product.quantita }}</p>
          <p class="product-description">{{ product.descrizione }}</p>
          <button class="add-to-cart-button default-btn" @click="addToCart">Aggiungi al carrello</button>
          <p v-if="addedToCart" class="text-green-500 font-bold">Aggiunto al carrello!</p>
          <NuxtLink v-if="addedToCart" to="/cart" class="default-btn w-1/6">Vai al carrello</NuxtLink>
          <p>Fornitore: <NuxtLink :to="`/fornitore/${fornitore?.id}`" class="default-link"> {{ fornitore?.nome }}</NuxtLink></p>
        </div>
      </div>

      <div v-else class="loading-message">Caricamento del prodotto...</div>
      <br>
      <NuxtLink to="/products" class="default-link"> ↩ Torna indietro</NuxtLink>
    </div>
    <FeaturedProducts />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed, ref, onMounted } from 'vue';

const route = useRoute();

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

interface Fornitore {
  id: number;
  nome: string;
}

import type { Ref } from 'vue';

const product: Ref<Product | null> = ref(null);
const fornitore: Ref<Fornitore | null> = ref(null);

const breadcrumbs = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Prodotti', to: '/search' },
  { label: product.value?.nome ?? 'Dettaglio prodotto' }
]);

  let addedToCart = ref(false);

const fetchProduct = async () => {
  try {
    product.value = await $fetch<Product>(`/api/products/${route.params.id}`);
  } catch (error) {
    console.error("ProductDetail: Error fetching product:", error);
  }
};

const fetchFornitore = async () => {
  try {
    fornitore.value = await $fetch<{ id: number; nome: string }>(`/api/fornitori/${product.value?.fornitore_id}`);
  } catch (error) {
    console.error("FornitoreDetail: Error fetching supplier:", error);
  }
};

onMounted(async () => {
  await fetchProduct();
  await fetchFornitore();
});

const router = useRouter()

const addToCart = async () => {
  const token = localStorage.getItem('token')

  if (!token) {
    return router.push('/login')
  }

  try {
    const productId = product.value?.id

    // Chiamata API per aggiungere il prodotto al carrello
    const response = await fetch('/api/add-to-cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`  // Passa il token nell'header
      },
      body: JSON.stringify({ productId })
    })

    const refreshedToken = response.headers.get('x-refreshed-token')
    if (refreshedToken) {
      localStorage.setItem('token', refreshedToken)
    }
      

    const data = await response.json()

    if (response.ok) {
      console.log('Prodotto aggiunto al carrello', data)
      addedToCart.value = true
    } else {
      console.error(data.message || 'Errore nell\'aggiungere al carrello')
    }
  } catch (error) {
    console.error('cacati adosso Errore nella richiesta:', error)
  }
}
</script>
