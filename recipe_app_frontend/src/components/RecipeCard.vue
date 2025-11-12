<script setup lang="ts">
import { computed } from 'vue'
import { useBookmarksStore } from '@/stores/bookmarks'
import TagChips from './TagChips.vue'
import { RouterLink } from 'vue-router'

export interface Recipe {
  id: string
  title: string
  image: string
  ingredients: string[]
  tags: string[]
  timeMinutes: number
  rating: number
  description: string
  steps: string[]
}

const props = defineProps<{
  recipe: Recipe
}>()

const bookmarks = useBookmarksStore()
const isBookmarked = computed(() => bookmarks.isBookmarked(props.recipe.id))

function toggleBookmark() {
  bookmarks.toggle(props.recipe.id)
}
</script>

<template>
  <article class="card" style="overflow:hidden;">
    <RouterLink :to="`/recipe/${recipe.id}`" style="text-decoration:none; color:inherit;">
      <img :src="recipe.image" :alt="recipe.title" style="width:100%; height:180px; object-fit:cover;" />
    </RouterLink>
    <div style="padding: var(--space-4); display:flex; flex-direction:column; gap: 10px;">
      <div style="display:flex; justify-content: space-between; gap: 8px; align-items:start;">
        <h3 style="font-weight: 800; font-size: 1.05rem; line-height: 1.2;">
          <RouterLink :to="`/recipe/${recipe.id}`" style="text-decoration:none; color:inherit;">
            {{ recipe.title }}
          </RouterLink>
        </h3>
        <button
          class="btn ghost"
          :aria-pressed="isBookmarked"
          :aria-label="isBookmarked ? 'Remove bookmark' : 'Add bookmark'"
          @click="toggleBookmark"
        >
          <span v-if="isBookmarked">★</span>
          <span v-else>☆</span>
        </button>
      </div>
      <div style="display:flex; gap: 8px; flex-wrap: wrap; align-items:center;">
        <span class="badge" aria-label="Time to cook">⏱ {{ recipe.timeMinutes }} min</span>
        <span class="badge" aria-label="Rating">⭐ {{ recipe.rating.toFixed(1) }}</span>
      </div>
      <TagChips :tags="recipe.tags" />
    </div>
  </article>
</template>
