import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: ()=>import('@/views/HomeView.vue')
    },
    {
      path: '/login',
      name: 'Login',
      component: ()=>import('@/views/LoginView.vue')
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: {
        requiresAuth: true
      }
    }
  ],
})

router.beforeEach((to) => {
  const isAuthenticated = store.getters['auth/isAuthenticated']
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    return {name: 'Login'}
  }

  if (to.name === 'Login' && isAuthenticated) {
    return {name: 'Dashboard'}
  }
})

export default router
