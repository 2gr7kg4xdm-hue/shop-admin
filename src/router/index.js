import { createWebHashHistory, createRouter } from 'vue-router'
import Layout from '@/views/layout/index.vue'
import Login from '@/views/login/index.vue'
import NotFound from '@/views/404.vue'
import Admin from '@/views/layouts/index.vue'
import GoodsList from '@/views/goods/index.vue'
import Category from '@/views/category/index.vue'
// 默认路由, 所有人都能访问
const routes = [
  {
    path: '/',
    name: 'admin',
    component: Admin,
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
// 动态路由（路径不带 /，作为 Admin 的子路由）
const asyncRoutes = [
  {
    path: '/',
    name: '/',
    component: Layout,
    meta: {
      title: '后台首页'
    }
  },
  {
    path: 'goods/list',
    name: 'goods/list',
    component: GoodsList,
    meta: {
      title: '商城管理'
    }
  },
  {
    path: 'category/list',
    name: 'category/list',
    component: Category,
    meta: {
      title: '分类列表'
    }
  }
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

// 动态添加路由的方法
export function addRouters(menus) {
  // 是否有新的路由
  let hasNewRouter = false
  const findAndAddRouters = (arr) => {
    arr.forEach(ele => {
      // frontpath 是 /goods/list，去掉开头的 / 得到 goods/list，与 asyncRoutes 匹配
      const path = ele.frontpath ? (ele.frontpath === '/' ? '/' : ele.frontpath.replace(/^\//, '')) : ele.frontpath
      const item = asyncRoutes.find(item => item.path === path)
      if (item && !router.hasRoute(item.name)) {
        router.addRoute('admin', item)
        hasNewRouter = true
      }
      if(ele.child && ele.child.length > 0) {
        findAndAddRouters(ele.child)
      }
    })
  }
  findAndAddRouters(menus)
  return hasNewRouter
}
