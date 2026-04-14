<template>
  <Hero />
  <FornitoriList />
  <FeaturedProducts />
</template>
<script>
export default {
  middleware: 'auth',
}
</script>