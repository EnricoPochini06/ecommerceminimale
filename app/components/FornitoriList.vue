<template>
  <div class="fornitori-container">
    <h2 class="fornitori-main-title">Fornitori</h2>
    <div v-if="loading">Caricamento...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <ul v-else>
      <FornitoreCard class="fornitori-item"
        v-for="f in fornitori" 
        :key="f.id"
        :f="f"
      />
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Fornitore {
  id: number;
  nome: string;
  indirizzo: string;
  telefono: string;
}

const fornitori = ref<Fornitore[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);

const fetchFornitori = async () => {
  try {
    const response = await $fetch<Fornitore[]>('/api/fornitori');
    fornitori.value = response;
  } catch (err) {
    console.error("Error fetching fornitori:", err);
    error.value = "Errore nel recupero dei fornitori";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchFornitori);
</script>

<style scoped>
.error {
  color: red;
}
</style>