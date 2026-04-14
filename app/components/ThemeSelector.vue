<template>
  <button
    type="button"
    class="theme-toggle-btn"
    :aria-label="selectedTheme === 'light' ? 'Attiva tema scuro' : 'Attiva tema chiaro'"
    :title="selectedTheme === 'light' ? 'Passa al tema scuro' : 'Passa al tema chiaro'"
    @click="toggleTheme"
  >
    <svg
      v-if="selectedTheme === 'light'"
      aria-hidden="true"
      viewBox="0 0 24 24"
      class="theme-toggle-icon"
      fill="currentColor"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 1.75a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V2.5a.75.75 0 0 1 .75-.75ZM12 19.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V20a.75.75 0 0 1 .75-.75ZM4.75 11.25a.75.75 0 0 1 0 1.5H2.5a.75.75 0 0 1 0-1.5h2.25ZM21.5 11.25a.75.75 0 0 1 0 1.5h-2.25a.75.75 0 0 1 0-1.5h2.25ZM6.348 5.288a.75.75 0 0 1 1.06 0l1.591 1.591a.75.75 0 0 1-1.06 1.061L6.348 6.348a.75.75 0 0 1 0-1.06ZM17.061 15.999a.75.75 0 0 1 1.06 0l1.592 1.592a.75.75 0 1 1-1.06 1.06l-1.592-1.59a.75.75 0 0 1 0-1.062ZM17.651 5.288a.75.75 0 0 1 0 1.06L16.06 7.94A.75.75 0 0 1 15 6.879l1.591-1.59a.75.75 0 0 1 1.06 0ZM6.939 15.999a.75.75 0 0 1 0 1.062l-1.591 1.59a.75.75 0 1 1-1.061-1.06l1.592-1.592a.75.75 0 0 1 1.06 0Z" />
    </svg>
    <svg
      v-else
      aria-hidden="true"
      viewBox="0 0 24 24"
      class="theme-toggle-icon"
      fill="currentColor"
    >
      <path d="M15.9 2.5c-1.7 1.2-2.9 3.7-2.9 6.2 0 4.2 2.8 7.9 6.8 9.3-1.7 2.1-4.4 3.4-7.2 3.4-5 0-9.1-4.1-9.1-9.2 0-4.9 4-9 8.9-9 .9 0 2.4.1 3.5.3Z" />
    </svg>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const selectedTheme = ref('light');

// Funzione per cambiare il tema
const changeTheme = () => {
  document.documentElement.classList.remove('light', 'dark');
  
  document.documentElement.classList.add(selectedTheme.value);

  localStorage.setItem('theme', selectedTheme.value);
};

const toggleTheme = () => {
  selectedTheme.value = selectedTheme.value === 'light' ? 'dark' : 'light';
  changeTheme();
};

// Funzione per caricare il tema salvato dal localStorage
onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    selectedTheme.value = savedTheme;
    changeTheme();
  }
});
</script>
