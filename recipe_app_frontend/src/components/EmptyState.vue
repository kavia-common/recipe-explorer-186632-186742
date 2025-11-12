<script setup lang="ts">
defineProps<{
  title: string
  message?: string
}>()
</script>

<template>
  <div class="card" style="padding: var(--space-8); text-align:center;">
    <div style="font-size: 40px; margin-bottom: 8px;">🍽️</div>
    <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 6px;">{{ title }}</h3>
    <p v-if="message" style="color:#6b7280;">{{ message }}</p>
  </div>
</template>
