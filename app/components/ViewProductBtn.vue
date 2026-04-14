<template>
  <RouterLink :to="`/product/${productId}`" class="view-product-btn">
    Visualizza prodotto
  </RouterLink>
</template>

<script setup lang="ts">

const props = defineProps<{
  productId: number;
}>();
</script>


