<template>
  <nav aria-label="Breadcrumb" class="breadcrumbs">
    <ol class="breadcrumbs-list">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="breadcrumbs-item"
      >
        <NuxtLink
          v-if="item.to && index !== items.length - 1"
          :to="item.to"
          class="breadcrumbs-link"
        >
          {{ item.label }}
        </NuxtLink>
        <span v-else class="breadcrumbs-current" :aria-current="index === items.length - 1 ? 'page' : undefined">
          {{ item.label }}
        </span>
        <span v-if="index !== items.length - 1" class="breadcrumbs-separator" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
interface BreadcrumbItem {
  label: string;
  to?: string;
}

defineProps<{
  items: BreadcrumbItem[];
}>();
</script>
