import { router } from './index.js'
import { useUserStore } from '@/store/user.js'
import { toast } from '@/utils/message.js'
import { addRouters } from './index.js'
import { showFullLoading, hideFullLoading } from '@/utils/loadingBar.js'
// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 显示loading进度条
  showFullLoading()
  const userStore = useUserStore()
  const token = userStore.token
  // 如果没登录，就跳回登录页
  if(!token && to.path !== '/login') {
    toast('请先登录', 'error')
    return next({path: '/login'})
  }
  // 防止重复登录
  if(token && to.path === '/login') {
    toast('请勿重新登录', 'error')
    return next({path: from.path ? from.path : '/'})
  }
  // 是否有新的路由
  let hasNewRouter = false
  // 登录了之后,动态添加路由
  if(token) {
    hasNewRouter = addRouters(userStore.userInfo.data.menus)
  }
  const title = to.meta.title ? to.meta.title : ''
  document.title = title + '--帝沙编程后台系统'
  if (hasNewRouter) {
    next(to.fullPath)
  } else {
    next()
  }
})
// 全局后置守卫
router.afterEach(() => {
  // 隐藏loading进度条
  hideFullLoading()
})