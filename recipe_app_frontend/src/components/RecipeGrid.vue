<script setup lang="ts">
import RecipeCard from './RecipeCard.vue'
import type { Recipe } from './RecipeCard.vue'

defineProps<{
  recipes: Recipe[]
}>()
</script>

<template>
  <div class="grid">
    <RecipeCard v-for="r in recipes" :key="r.id" :recipe="r" />
  </div>
</template>
