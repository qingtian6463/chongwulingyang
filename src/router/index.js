import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/pet/:id',
    name: 'PetDetail',
    component: () => import('@/views/PetDetail.vue')
  },
  {
    path: '/adopt/:id',
    name: 'AdoptForm',
    component: () => import('@/views/AdoptForm.vue')
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('@/views/Favorites.vue')
  },
  {
    path: '/my-applications',
    name: 'MyApplications',
    component: () => import('@/views/MyApplications.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
