<template>
  <div
    ref="containerRef"
    class="product-zoom-wrapper"
    @mouseenter="showZoom"
    @mouseleave="hideZoom"
    @mousemove="updateZoom"
  >
    <img :src="src" :alt="alt" class="product-image-img" />

    <div
      v-if="zoomVisible"
      class="product-zoom-panel"
      :style="zoomStyle"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const props = withDefaults(defineProps<{
  src: string;
  alt?: string;
}>(), {
  alt: 'Product image'
});

const containerRef = ref<HTMLElement | null>(null);
const zoomVisible = ref(false);
const zoomX = ref(50);
const zoomY = ref(50);

const zoomStyle = computed(() => ({
  backgroundImage: `url(${props.src})`,
  backgroundPosition: `${zoomX.value}% ${zoomY.value}%`
}));

const showZoom = () => {
  zoomVisible.value = true;
};

const hideZoom = () => {
  zoomVisible.value = false;
};

const updateZoom = (event: MouseEvent) => {
  const el = containerRef.value;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;

  zoomX.value = Math.min(100, Math.max(0, x));
  zoomY.value = Math.min(100, Math.max(0, y));
};
</script>
