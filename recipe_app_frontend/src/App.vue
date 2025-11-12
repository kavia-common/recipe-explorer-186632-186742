<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="app-container">
    <NavBar />
    <main class="container" style="padding-top: var(--space-8); padding-bottom: var(--space-10);">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* Layout styling handled via theme.css */
</style>
