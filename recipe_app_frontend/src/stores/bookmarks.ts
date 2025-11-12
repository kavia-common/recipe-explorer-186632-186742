import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Recipe } from '@/components/RecipeCard.vue'

const STORAGE_KEY = 'recipe_bookmarks_v1'

// PUBLIC_INTERFACE
export const useBookmarksStore = defineStore('bookmarks', () => {
  /**
   * Simple bookmark store that persists to localStorage.
   */
  const ids = ref<string[]>(load())

  function load(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.value))
    } catch {
      // no-op
    }
  }

  // PUBLIC_INTERFACE
  function toggle(id: string) {
    const index = ids.value.indexOf(id)
    if (index >= 0) ids.value.splice(index, 1)
    else ids.value.push(id)
    persist()
  }

  // PUBLIC_INTERFACE
  function isBookmarked(id: string) {
    return ids.value.includes(id)
  }

  // PUBLIC_INTERFACE
  function remove(id: string) {
    ids.value = ids.value.filter(x => x !== id)
    persist()
  }

  // PUBLIC_INTERFACE
  function recipes(all: Recipe[]): Recipe[] {
    const set = new Set(ids.value)
    return all.filter(r => set.has(r.id))
  }

  return { ids, toggle, isBookmarked, remove, recipes }
})
