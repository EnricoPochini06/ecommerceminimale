<template>
  <Hero />
  <FornitoriList />
</template>
<script>
export default {
  middleware: 'auth',
}
</script>