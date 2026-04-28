import router from './index.js'
import { useUserStore } from '@/store/user.js'
import { toast } from '@/utils/message.js'
router.beforeEach((to, from, next) => {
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
  next()
})