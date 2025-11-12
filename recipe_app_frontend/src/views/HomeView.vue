<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import RecipeGrid from '@/components/RecipeGrid.vue'
import EmptyState from '@/components/EmptyState.vue'
import SkeletonGrid from '@/components/SkeletonGrid.vue'
import { useRecipesStore } from '@/stores/recipes'

const store = useRecipesStore()

const q = ref<string>('')
const ingredients = ref<string[]>([])
const error = ref<string | null>(null)
const loading = ref<boolean>(true)

onMounted(async () => {
  try {
    loading.value = true
    await store.loadRecipes()
  } catch (e: unknown) {
    const msg = (e as { message?: string })?.message ?? 'Failed to load recipes'
    error.value = msg
  } finally {
    loading.value = false
  }
})

watch([q, ingredients], () => {
  store.applyFilters({ q: q.value, ingredients: ingredients.value })
})

function onSearch(payload: { q: string; ingredients: string[] }) {
  q.value = payload.q
  ingredients.value = payload.ingredients
}
</script>

<template>
  <section class="card" style="padding: var(--space-6); margin-bottom: var(--space-6);">
    <h1 style="font-size: 1.5rem; font-weight: 700; margin-bottom: var(--space-4); color: var(--color-text);">
      Explore Recipes
    </h1>
    <SearchBar @search="onSearch" />
  </section>

  <section aria-live="polite" aria-busy="true">
    <SkeletonGrid v-if="loading" />
    <div v-else>
      <div v-if="error" class="card" style="padding: var(--space-5); border-left: 4px solid var(--color-error);">
        <p style="color: var(--color-error); font-weight: 600;">{{ error }}</p>
      </div>
      <template v-else>
        <RecipeGrid v-if="store.filtered.length" :recipes="store.filtered" />
        <EmptyState v-else title="No recipes found" message="Try different keywords or ingredients." />
      </template>
    </div>
  </section>
</template>
