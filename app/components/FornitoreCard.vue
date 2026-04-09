<template>
    <div class="fornitore-card-container">
        <NuxtLink :to="`/fornitore/${f.id}`" class="fornitori-title default-link">
            <h3>{{ f.nome }}</h3>
        </NuxtLink>
        <p>Indirizzo: {{ f.indirizzo }}</p>
        <p>Telefono: {{ f.telefono }}</p>
    </div>
</template>

<script setup lang="ts">

const props = defineProps({
  f: {
    type: Object,
    required: true,
    default: () => ({
        nome: 'Nome Fornitore',
        indirizzo: 'Indirizzo Fornitore',
        telefono: 'Telefono Fornitore',
    }),
  },
});
</script>