<template>
  <div>
    <Breadcrumbs :items="breadcrumbs" />
    <FornitoriList />
  </div>
</template>

<script setup lang="ts">
const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Fornitori' }
];
</script>
