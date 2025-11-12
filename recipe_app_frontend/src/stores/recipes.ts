import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/utils/api'
import type { Recipe } from '@/components/RecipeCard.vue'

// PUBLIC_INTERFACE
export const useRecipesStore = defineStore('recipes', () => {
  /**
   * Holds all recipes and filtered list with loading status.
   */
  const all = ref<Recipe[]>([])
  const filtered = ref<Recipe[]>([])
  const loaded = ref<boolean>(false)

  // PUBLIC_INTERFACE
  function applyFilters(filters: { q?: string; ingredients?: string[] }) {
    const q = (filters.q || '').toLowerCase()
    const ings = (filters.ingredients || []).map(s => s.toLowerCase())
    let data = [...all.value]

    if (q) {
      data = data.filter(r => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q))
    }
    if (ings.length) {
      data = data.filter(r =>
        ings.every(ing => r.ingredients.some(i => i.toLowerCase().includes(ing)))
      )
    }
    filtered.value = data
  }

  // PUBLIC_INTERFACE
  async function loadRecipes() {
    const res = await api.listRecipes()
    all.value = res
    filtered.value = res
    loaded.value = true
  }

  // PUBLIC_INTERFACE
  async function ensureRecipe(id: string) {
    if (!all.value.length) {
      await loadRecipes()
    }
    const exists = all.value.find(r => r.id === id)
    if (!exists) {
      const r = await api.getRecipe(id)
      if (r) {
        all.value.push(r)
        applyFilters({})
      }
    }
  }

  // PUBLIC_INTERFACE
  function getById(id: string) {
    return all.value.find(r => r.id === id)
  }

  const count = computed(() => all.value.length)

  return { all, filtered, loaded, count, applyFilters, loadRecipes, ensureRecipe, getById }
})
