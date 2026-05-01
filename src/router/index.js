import { createWebHashHistory, createRouter } from 'vue-router'
import Layout from '@/views/layout/index.vue'
import Login from '@/views/login/index.vue'
import NotFound from '@/views/404.vue'
import Admin from '@/views/layouts/index.vue'
import GoodsList from '@/views/goods/GoodsList.vue'
const routes = [
  {
    path: '/',
    component: Admin,
    children: [
      {
        path: '/',
        component: Layout,
        meta: {
          title: '后台首页'
        }
      },
      {
        path: 'goods/list',
        component: GoodsList,
        meta: {
          title: '商品管理'
        }
      }
    ]
  },
  {
    path: '/login',
    component: Login,
    meta: {
      title: '登录页'
    }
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