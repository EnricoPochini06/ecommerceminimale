<template>
  <div class="cart-page">
    <div v-if="cartItems.length === 0" class="continue-shopping">
      <span>Aggiungi i prodotti al carrello prima di effettuare il checkout</span>
      <NuxtLink to="/search"><button class="default-btn">Vai ai Prodotti</button></NuxtLink>
    </div>

    <div v-else class="cart-layout">
      <div class="cart-products">
        <h4 class="section-title">Carrello</h4>
        <div class="product-card-section">
          <ProductCard 
            v-for="product in cartItems" 
            :key="product.id" 
            :qty="product.qty"
            :p="product" />
        </div>
      </div>

      <aside class="cart-sidebar">
        <h5 class="cart-sidebar-title">Riepilogo</h5>
        <p class="cart-sidebar-text">Controlla i prodotti selezionati e procedi al pagamento quando sei pronto.</p>
        <NuxtLink to="/checkout">
          <Button @click="checkout" class="default-btn">Procedi al pagamento</Button>
        </NuxtLink>
      </aside>
    </div>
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

    const refreshedToken = response.headers.get('x-refreshed-token');
    if (refreshedToken) {
      localStorage.setItem('token', refreshedToken);
    }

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
