import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/recipe/:id', name: 'recipe-details', component: () => import('../views/RecipeDetails.vue'), props: true },
    { path: '/bookmarks', name: 'bookmarks', component: () => import('../views/BookmarksView.vue') },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('../views/NotFound.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
