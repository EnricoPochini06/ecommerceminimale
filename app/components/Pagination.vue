<template>
  <div class="pagination-container">
    <button
      :disabled="currentPage === 1"
      @click="goToFirstPage"
      v-if="previousPage > 0"
      class="pagination-btn"
    >
      ‹‹
    </button>

    <button
      :disabled="currentPage === 1"
      @click="goToPreviousPage"
      v-if="previousPage > 0"
      class="pagination-btn"
    >
      ‹
    </button>

    <span @click="goToPreviousPage" v-if="previousPage > 0" class="pagination-page-number pagination-page-number-control">{{ previousPage }}</span>
    <span class="pagination-page-number current-page-number">{{ currentPage }}</span>
    <span @click="goToNextPage" v-if="nextPage <= totalPages" class="pagination-page-number pagination-page-number-control">{{ nextPage }}</span>
    <span v-if="currentPage !== totalPages && currentPage !== totalPages-1">. . .</span>
    <span @click="goToLastPage" v-if="currentPage !== totalPages && currentPage !== totalPages-1" class="pagination-page-number pagination-page-number-control">{{ totalPages }}</span>

    <button
      :disabled="currentPage === totalPages"
      @click="goToNextPage"
      v-if="currentPage !== totalPages"
      class="pagination-btn"
    >
      ›
    </button>

    <input
      type="number"
      v-model.number="pageInput"
      :min="1"
      :max="totalPages"
      placeholder="Inserisci una pagina"
      class=" pagination-input text-black"
    />
    <button
      @click="goToPage"
      :disabled="pageInput < 1 || pageInput > totalPages"
      class=" pagination-btn"
    >
      Vai
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const pageInput = ref(1);

const props = defineProps({
  previousPage: {
    type: Number,
    required: true,
  },
  currentPage: {
    type: Number,
    required: true,
  },
  nextPage: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits([
  'update:currentPage',
  'update:previousPage',
  'update:nextPage'
]);

const goToFirstPage = () => {
  emit('update:currentPage', 1);
  emit('update:previousPage', 0);
  emit('update:nextPage', 2);
};

const goToPreviousPage = () => {
  if (props.currentPage > 1) {
    emit('update:currentPage', props.currentPage - 1);
    emit('update:nextPage', props.nextPage - 1);
    if (props.currentPage - 1 >= 1) {
      emit('update:previousPage', props.previousPage - 1);
    }
  }
};

const goToNextPage = () => {
  if (props.currentPage < props.totalPages) {
    emit('update:currentPage', props.currentPage + 1);
    emit('update:previousPage', props.previousPage + 1);
    if (props.currentPage + 1 <= props.totalPages) {
      emit('update:nextPage', props.nextPage + 1);
    }
  }
};

const goToPage = () => {
  if (pageInput.value >= 1 && pageInput.value <= props.totalPages) {
    emit('update:currentPage', pageInput.value);
    emit('update:previousPage', pageInput.value - 1);
    emit('update:nextPage', pageInput.value + 1);
  }
};

const goToLastPage = () => {
  emit('update:currentPage', props.totalPages);
  emit('update:previousPage', props.totalPages - 1);
  emit('update:nextPage', props.totalPages + 1);
};
</script>