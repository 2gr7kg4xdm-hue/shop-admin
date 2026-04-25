import { createWebHashHistory, createRouter } from 'vue-router'
import Layout from '@/views/layout/index.vue'
import Login from '@/views/login/index.vue'
import NotFound from '@/views/404.vue'
const routes = [
  {
    path: '/',
    component: Layout 
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    component: NotFound
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router