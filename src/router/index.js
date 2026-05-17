import { createWebHashHistory, createRouter } from 'vue-router'
import Layout from '@/views/layout/index.vue'
import Login from '@/views/login/index.vue'
import NotFound from '@/views/404.vue'
import Admin from '@/views/layouts/index.vue'
import GoodsList from '@/views/goods/index.vue'
import Category from '@/views/category/index.vue'
import User from '@/views/user/index.vue'
import Order from '@/views/order/index.vue'
import Comment from '@/views/comment/index.vue'
import Image from '@/views/imageStore/index.vue'
import Notice from '@/views/notice/index.vue'
import Setting from '@/views/setting/index.vue'
import Coupon from '@/views/coupon/index.vue'
import Manager from '@/views/manager/index.vue'
import Access from '@/views/access/index.vue'
import Role from '@/views/role/index.vue'
import Sku from '@/views/sku/index.vue'
import Level from '@/views/level/index.vue'
import Buy from '@/views/setting/buy.vue'
import Ship from '@/views/setting/ship.vue'
import DistributionIndex from '@/views/distribution/index.vue'
import DistributionSetting from '@/views/distribution/setting.vue'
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
    path: 'user/list',
    name: 'user/list',
    component: User,
    meta: {
      title: '用户管理'
    }
  },
  {
    path: 'order/list',
    name: 'order/list',
    component: Order,
    meta: {
      title: '订单管理'
    }
  },
  {
    path: 'comment/list',
    name: 'comment/list',
    component: Comment,
    meta: {
      title: '评论管理'
    }
  },
  {
    path: 'image/list',
    name: 'image/list',
    component: Image,
    meta: {
      title: '图库列表'
    }
  },
  {
    path: 'notice/list',
    name: 'notice/list',
    component: Notice,
    meta: {
      title: '公告列表'
    }
  },
  {
    path: 'setting/base',
    name: 'setting/base',
    component: Setting,
    meta: {
      title: '配置列表'
    }
  },
  {
    path: 'coupon/list',
    name: 'coupon/list',
    component: Coupon,
    meta: {
      title: '优惠券列表'
    }
  },
  {
    path: 'manager/list',
    name: 'manager/list',
    component: Manager,
    meta: {
      title: '管理员列表'
    }
  },
  {
    path: 'access/list',
    name: 'access/list',
    component: Access,
    meta: {
      title: '菜单权限列表'
    }
  },
  {
    path: 'role/list',
    name: 'role/list',
    component: Role,
    meta: {
      title: '角色列表'
    }
  },
  {
    path: 'skus/list',
    name: 'skus/list',
    component: Sku,
    meta: {
      title: '规格列表'
    }
  },
  {
    path: 'category/list',
    name: 'category/list',
    component: Category,
    meta: {
      title: '分类列表'
    }
  },
  {
    path: 'level/list',
    name: 'level/list',
    component: Level,
    meta: {
      title: '会员等级'
    }
  },
  {
    path: 'setting/buy',
    name: 'setting/buy',
    component: Buy,
    meta: {
      title: '交易设置'
    }
  },
  {
    path: 'setting/ship',
    name: 'setting/ship',
    component: Ship,
    meta: {
      title: '物流设置'
    }
  },
  {
    path: 'distribution/index',
    name: 'distribution/index',
    component: DistributionIndex,
    meta: {
      title: '分销员管理'
    }
  },
  {
    path: 'distribution/setting',
    name: 'distribution/setting',
    component: DistributionSetting,
    meta: {
      title: '分销设置'
    }
  },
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
