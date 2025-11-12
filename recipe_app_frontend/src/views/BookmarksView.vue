<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useBookmarksStore } from '@/stores/bookmarks'
import { useRecipesStore } from '@/stores/recipes'
import RecipeGrid from '@/components/RecipeGrid.vue'
import EmptyState from '@/components/EmptyState.vue'

const recipesStore = useRecipesStore()
const bookmarksStore = useBookmarksStore()
const loading = ref(true)

onMounted(async () => {
  if (!recipesStore.loaded) {
    await recipesStore.loadRecipes().catch(() => {})
  }
  loading.value = false
})
</script>

<template>
  <section class="card" style="padding: var(--space-6); margin-bottom: var(--space-6);">
    <h1 style="font-size: 1.5rem; font-weight: 700;">Your Bookmarks</h1>
    <p style="color:#6b7280; margin-top: 6px;">Saved recipes for quick access.</p>
  </section>

  <section>
    <RecipeGrid
      v-if="bookmarksStore.recipes(recipesStore.all).length"
      :recipes="bookmarksStore.recipes(recipesStore.all)"
    />
    <EmptyState
      v-else
      title="No bookmarks yet"
      message="Save your favorite recipes to see them here."
    />
  </section>
</template>
