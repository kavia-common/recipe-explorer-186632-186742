<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useRecipesStore } from '@/stores/recipes'
import { useBookmarksStore } from '@/stores/bookmarks'
import TagChips from '@/components/TagChips.vue'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const id = computed(() => String(route.params.id))
const store = useRecipesStore()
const bookmarks = useBookmarksStore()

const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    loading.value = true
    if (!store.loaded) {
      await store.loadRecipes()
    }
    await store.ensureRecipe(id.value)
  } catch (e: unknown) {
    const msg = (e as { message?: string })?.message ?? 'Failed to load recipe'
    error.value = msg
  } finally {
    loading.value = false
  }
})

const recipe = computed(() => store.getById(id.value))
const isBookmarked = computed(() => bookmarks.isBookmarked(id.value))

function toggleBookmark() {
  if (!recipe.value) return
  bookmarks.toggle(recipe.value.id)
}
</script>

<template>
  <section v-if="loading">
    <div class="card" style="height: 220px; margin-bottom: var(--space-6);"></div>
    <div class="grid">
      <div class="card" style="height: 140px;"></div>
      <div class="card" style="height: 260px; grid-column: span 2;"></div>
    </div>
  </section>

  <section v-else>
    <div v-if="error">
      <EmptyState :title="'Error loading recipe'" :message="error" />
    </div>
    <div v-else-if="!recipe">
      <EmptyState title="Recipe not found" message="The recipe you're looking for doesn't exist." />
    </div>
    <div v-else>
      <article class="card" style="overflow: hidden; margin-bottom: var(--space-6);">
        <img
          :src="recipe.image"
          :alt="recipe.title"
          style="width: 100%; height: 280px; object-fit: cover;"
        />
        <div style="padding: var(--space-6);">
          <div style="display:flex; justify-content: space-between; align-items: start; gap: 12px;">
            <div>
              <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 8px;">
                {{ recipe.title }}
              </h1>
              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <span class="badge" aria-label="Time to cook">
                  ⏱ {{ recipe.timeMinutes }} min
                </span>
                <span class="badge" aria-label="Rating">
                  ⭐ {{ recipe.rating.toFixed(1) }}
                </span>
              </div>
            </div>
            <button
              class="btn"
              :aria-pressed="isBookmarked"
              :aria-label="isBookmarked ? 'Remove bookmark' : 'Add bookmark'"
              :class="{ secondary: isBookmarked }"
              @click="toggleBookmark"
            >
              {{ isBookmarked ? 'Bookmarked' : 'Bookmark' }}
            </button>
          </div>

          <p style="margin-top: 12px; color: #4b5563;">
            {{ recipe.description }}
          </p>

          <div style="margin-top: var(--space-6);">
            <TagChips :tags="recipe.tags" />
          </div>
        </div>
      </article>

      <section class="grid" style="align-items: start;">
        <div class="card" style="padding: var(--space-6);">
          <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: var(--space-4);">Ingredients</h2>
          <ul>
            <li v-for="(item, idx) in recipe.ingredients" :key="idx" style="padding: 6px 0; color:#374151;">
              • {{ item }}
            </li>
          </ul>
        </div>

        <div class="card" style="padding: var(--space-6); grid-column: span 2;">
          <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: var(--space-4);">Steps</h2>
          <ol>
            <li v-for="(step, idx) in recipe.steps" :key="idx" style="padding: 10px 0; color:#374151;">
              <strong style="color:#1f2937;">Step {{ idx + 1 }}:</strong> {{ step }}
            </li>
          </ol>
        </div>
      </section>
    </div>
  </section>
</template>
