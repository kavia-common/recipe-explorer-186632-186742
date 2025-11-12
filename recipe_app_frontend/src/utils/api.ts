import type { Recipe } from '@/components/RecipeCard.vue'
import { mockRecipes } from './mockData'

const BASE = import.meta.env.VITE_API_BASE as string | undefined
// Note: To enable backend API integration, set VITE_API_BASE in your .env file to your API URL.
// Example: VITE_API_BASE=https://api.example.com

async function safeFetch<T>(path: string): Promise<T> {
  if (!BASE) {
    // When no API base is configured, use mock data
    throw new Error('NO_API_BASE')
  }
  const url = `${BASE}${path}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json() as Promise<T>
}

// PUBLIC_INTERFACE
export const api = {
  /** List recipes. If API base is set, will fetch from the server (?q=&ingredients=). Otherwise returns mock data. */
  async listRecipes(filters?: { q?: string; ingredients?: string[] }): Promise<Recipe[]> {
    try {
      if (BASE) {
        const q = new URLSearchParams()
        if (filters?.q) q.set('q', filters.q)
        if (filters?.ingredients?.length) q.set('ingredients', filters.ingredients.join(','))
        const qs = q.toString()
        const path = `/recipes${qs ? `?${qs}` : ''}`
        return await safeFetch<Recipe[]>(path)
      }
      return mockRecipes
    } catch (e: unknown) {
      const err = e as { message?: string } | undefined
      if (err?.message === 'NO_API_BASE') {
        return mockRecipes
      }
      // Gracefully fallback to mock on any error
      return mockRecipes
    }
  },

  /** Get a single recipe by id. Falls back to mock when API is not configured or on error. */
  async getRecipe(id: string): Promise<Recipe | undefined> {
    try {
      if (BASE) {
        return await safeFetch<Recipe>(`/recipes/${id}`)
      }
      return mockRecipes.find(r => r.id === id)
    } catch {
      return mockRecipes.find(r => r.id === id)
    }
  }
}
