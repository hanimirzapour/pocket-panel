import { createRouter, createWebHistory } from 'vue-router'
import dashboardLayout from "@/layout/Dashboard.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: dashboardLayout,
      children: [
        {
          path: '/',
          name: 'Home',
          component: () => import('@/views/Home.vue'),
        },
        {
          path: '/pocket/admin',
          name: 'Pockets',
          component: () => import('@/views/Pocket.vue'),
        },
        {
          path: "/pocket/admin/:id/answer",
          name: "answer",
          component: () => import('@/views/Answer.vue'),
        },
        {
          path: '/profile',
          name: 'Profile',
          component: () => import('@/views/Profile.vue'),
        },
      ],
    },
  ],
})

export default router
