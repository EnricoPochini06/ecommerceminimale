<template>
  <div class="product-card">
    <NuxtLink :to="`/product/${p.id}`"><img :src="p.img" alt="Product Image" class="product-image"/></NuxtLink>
    <div class="product-info">
      <NuxtLink :to="`/product/${p.id}`" class="product-title default-link">{{ p.nome }}</NuxtLink>
      <Divisorio />
      <p class="product-description">{{ p.descrizione }}</p>
      <p class="product-price">€{{ p.prezzo }}</p>
      <p v-if="p.quantity !== undefined" class="product-quantity">Quantità: {{ p.quantity }}</p>
      <div class="mt-auto pt-3">
        <view-product-btn :product-id="p.id" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  p: {
    type: Object,
    required: true,
    default: () => ({
      nome: 'Product Name',
      descrizione: 'Product Description',
      prezzo: 0,
      img: 'https://via.placeholder.com/150',
      qty: null,
    }),
  },
});
</script>
