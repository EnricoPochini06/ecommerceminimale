<template>
  <div class="search-shell">
    <button
      type="button"
      class="search-toggle-btn"
      aria-label="Apri ricerca"
      @click="toggleSearchBar"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="search-toggle-icon">
        <circle cx="11" cy="11" r="6.5" stroke-width="1.8" />
        <path d="M16 16L21 21" stroke-linecap="round" stroke-width="1.8" />
      </svg>
    </button>

    <div v-if="isSearchOpen" class="search-popover">
      <div class="search-box">
        <input
          ref="inputRef"
          v-model="keywords"
          type="text"
          class="search-input"
          placeholder="Cerca prodotti o fornitori..."
          @keyup.enter="search"
          @keyup.esc="closeSearch"
        />
        <button type="button" class="search-submit-btn" @click="search">
          Cerca
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';

const isSearchOpen = ref(false);
const keywords = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
const router = useRouter();

const toggleSearchBar = async () => {
  isSearchOpen.value = !isSearchOpen.value;

  if (isSearchOpen.value) {
    await nextTick();
    inputRef.value?.focus();
  }
};

const closeSearch = () => {
  isSearchOpen.value = false;
};

const search = () => {
  const value = keywords.value.trim();

  if (!value) {
    return;
  }

  console.log('Ricerca placeholder:', value);
  closeSearch();
  router.push({
    path: '/search',
    query: { q: value }
  });
};
</script>
