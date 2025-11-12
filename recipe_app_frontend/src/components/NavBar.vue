<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
const route = useRoute()
const isActive = (name: string) => computed(() => route.name === name)
</script>

<template>
  <header
    class="nav"
    style="
      position: sticky; top: 0; z-index: 50;
      border-bottom: 1px solid #e5e7eb;
      background: rgba(255,255,255,0.8);
      backdrop-filter: saturate(180%) blur(8px);
    "
    aria-label="Main navigation"
  >
    <div class="container" style="display:flex; align-items: center; justify-content: space-between; padding: 14px 0;">
      <RouterLink to="/" style="display:flex; align-items:center; gap:10px; text-decoration:none;">
        <div style="width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, var(--color-primary), #60a5fa); display:flex; align-items:center; justify-content:center; color:white; font-weight:800;">
          R
        </div>
        <span style="font-weight:800; color: var(--color-text);">Recipe Explorer</span>
      </RouterLink>

      <nav style="display:flex; gap: 12px;">
        <RouterLink
          to="/"
          :class="['nav-link', { active: isActive('home').value }]"
          aria-current="page"
        >Home</RouterLink>
        <RouterLink
          to="/bookmarks"
          :class="['nav-link', { active: isActive('bookmarks').value }]"
        >Bookmarks</RouterLink>
        <a
          href="https://vite.dev"
          target="_blank"
          rel="noreferrer"
          class="nav-link"
          aria-label="External link to Vite"
        >Help</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.nav-link {
  color: #374151;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background .2s ease, color .2s ease;
  text-decoration: none;
}
.nav-link:hover {
  background: #eef2ff;
  color: #1d4ed8;
}
.nav-link.active {
  background: #dbeafe;
  color: #1d4ed8;
  font-weight: 700;
}
</style>
