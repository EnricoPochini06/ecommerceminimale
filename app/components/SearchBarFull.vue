<template>
  <div class="search-shell p-6">
    <h2 class="p-2 text-bold">Cerca dei prodotti</h2>
    <div class="search-box">
      <input
        ref="inputRef"
        v-model="keywords"
        type="text"
        class="search-input"
        placeholder="Cerca prodotti o fornitori..."
        @input="search"
      />
      <button type="button" class="search-submit-btn" @click="search">
        Cerca
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const keywords = ref('');
const router = useRouter();

const search = () => {
  const value = keywords.value.trim();

  if (!value) {
    return;
  }

  console.log('Ricerca:', value);
  router.push({
    path: '/search',
    query: { q: value }
  });
};
</script>
