<script setup lang="ts">
defineProps<{
  tags: string[]
}>()
</script>

<template>
  <div style="display:flex; gap: 8px; flex-wrap: wrap;">
    <span v-for="(t, i) in tags" :key="i" class="badge" :aria-label="`Tag ${t}`">
      # {{ t }}
    </span>
  </div>
</template>
