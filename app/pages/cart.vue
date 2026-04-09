<template>
  <div class="flex flex-col px-10 gap-6 items-center">
    <div class="section-wrapper">
      <h4 class="section-title">Carrello: </h4>
      <div  class="product-card-section mx-10 ">
        <ProductCard 
          v-for="product in cartItems" 
          :key="product.id" 
          :qty="product.qty"
          :p="product" />
      </div>
    </div>
    <NuxtLink to="/checkout"><Button @click="checkout" class="default-btn my-10">Procedi al pagamento</Button></NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface CartItem {
  id: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  img: string;
  qty: number;
}


const cartItems = ref<CartItem[]>([]);

onMounted(async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    const response = await fetch('/api/cart', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
      cartItems.value = await response.json();
    } else {
      console.error('Errore caricamento carrello', await response.json());
    }
  } catch (err) {
    console.error('Errore fetch carrello:', err);
  }
});

const checkout = () => {
  if (cartItems.value.length === 0) return;
};
</script>