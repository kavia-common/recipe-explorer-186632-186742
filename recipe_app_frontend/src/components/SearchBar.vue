<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'search', payload: { q: string; ingredients: string[] }): void
}>()

const q = ref<string>('')
const ingredientsText = ref<string>('')

function submit() {
  const ingredients = ingredientsText.value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
  emit('search', { q: q.value.trim(), ingredients })
}
</script>

<template>
  <form @submit.prevent="submit" style="display: grid; gap: var(--space-4); grid-template-columns: 1fr; align-items:center;">
    <div style="display:grid; gap: var(--space-4); grid-template-columns: 1fr; }
    ">
      <label class="sr-only" for="q">Search recipes</label>
      <input
        id="q"
        class="input"
        type="text"
        placeholder="Search recipes by name (e.g., pasta, curry)..."
        v-model="q"
        @keyup.enter="submit"
        aria-label="Search by recipe name"
      />
      <label class="sr-only" for="ing">Ingredients</label>
      <input
        id="ing"
        class="input"
        type="text"
        placeholder="Ingredients (comma-separated, e.g., tomato, basil)"
        v-model="ingredientsText"
        @keyup.enter="submit"
        aria-label="Filter by ingredients"
      />
    </div>
    <div>
      <button class="btn" type="submit" aria-label="Search recipes">Search</button>
    </div>
  </form>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0);
  white-space: nowrap; border: 0;
}
@media (min-width: 768px) {
  form {
    grid-template-columns: 1fr auto;
  }
}
</style>
