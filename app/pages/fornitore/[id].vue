<template>
  <div>
    <Breadcrumbs :items="breadcrumbs" />
    <div class="fornitore-detail">
      <div v-if="fornitore" class="fornitore-content">
        <!-- Dettagli del fornitore -->
        <div class="fornitore-info">
          <h1 class="fornitore-title">{{ fornitore.nome }}</h1>
          <Divisorio />
          <p class="fornitore-indirizzo">{{ fornitore.indirizzo }}</p>
          <p class="fornitore-telefono">Tel: {{ fornitore.telefono }}</p>
        </div>
      </div>

      <NuxtLink v-if="fornitore" to="/fornitori" class="default-link"> ↩ Torna alla lista fornitori</NuxtLink>
      <ProdottiDelFornitore 
        v-if="fornitore" 
        :fornitoreId="fornitore.id" 
      />
      <div v-else class="loading-message">Caricamento del fornitore...</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed, ref, onMounted } from 'vue';

const route = useRoute();

interface Fornitore {
  id: number;
  nome: string;
  indirizzo: string;
  telefono: string;
}

import type { Ref } from 'vue';

const fornitore: Ref<Fornitore | null> = ref(null);

const breadcrumbs = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Fornitori', to: '/fornitori' },
  { label: fornitore.value?.nome ?? 'Dettaglio fornitore' }
]);

const fetchFornitore = async () => {
  try {
    fornitore.value = await $fetch<Fornitore>(`/api/fornitori/${route.params.id}`);
  } catch (error) {
    console.error("FornitoreDetail: Error fetching supplier:", error);
  }
};


onMounted(async () => {
  await fetchFornitore();
});
</script>
