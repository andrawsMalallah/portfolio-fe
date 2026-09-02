import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const PublicLayout = () => import('@/layouts/PublicLayout.vue')
const DashboardLayout = () => import('@/layouts/DashboardLayout.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: PublicLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/public/Home.vue'),
        },
        {
          path: 'projects/:slug',
          name: 'project-detail',
          component: () => import('@/views/public/ProjectDetail.vue'),
        },
        {
          path: 'about',
          name: 'about',
          component: () => import('@/views/public/About.vue'),
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('@/views/public/Contact.vue'),
        },
      ],
    },
    {
      path: '/dashboard/login',
      name: 'dashboard-login',
      component: () => import('@/views/dashboard/Login.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/dashboard',
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard-home',
          component: () => import('@/views/dashboard/DashboardHome.vue'),
        },
        {
          path: 'projects',
          name: 'dashboard-projects',
          component: () => import('@/views/dashboard/ProjectsManage.vue'),
        },
        {
          path: 'pages',
          name: 'dashboard-pages',
          component: () => import('@/views/dashboard/PagesManage.vue'),
        },
        {
          path: 'messages',
          name: 'dashboard-messages',
          component: () => import('@/views/dashboard/MessagesInbox.vue'),
        },
        {
          path: 'settings',
          name: 'dashboard-settings',
          component: () => import('@/views/dashboard/Settings.vue'),
        },
        {
          path: 'profile',
          name: 'dashboard-profile',
          component: () => import('@/views/dashboard/Profile.vue'),
        },
      ],
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'dashboard-login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'dashboard-home' }
  }

  return true
})

export default router
