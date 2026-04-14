<template>
  <div>
    <Breadcrumbs :items="breadcrumbs" />
    <FeaturedProducts />
  </div>
</template>

<script setup lang="ts">
const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Prodotti', to: '/search' },
  { label: 'In evidenza' }
];
</script>
