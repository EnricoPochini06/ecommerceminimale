<template>
  <div class="flex items-center space-x-4">
    <label for="theme" class="theme-label-text">Seleziona tema:</label>
    
    <select
      id="theme"
      v-model="selectedTheme"
      @change="changeTheme"
      class="theme-dropbox-menu"
    >
      <option value="light">Tema chiaro</option>
      <option value="dark">Tema scuro</option>
    </select>
  </div>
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

// Funzione per caricare il tema salvato dal localStorage
onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    selectedTheme.value = savedTheme;
    changeTheme();
  }
});
</script>