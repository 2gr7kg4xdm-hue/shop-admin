import { useUserStore } from '@/store/user.js'
function hasPermission(value, el) {
  const userStore = useUserStore()
  if(!Array.isArray(value)) {
    throw new Error(`请进行配置,例如v-permission = ['']`)
  }
  const hasAuth = value.findIndex(item => userStore.userInfo?.data?.ruleNames?.includes(item)) !== -1
  if(!hasAuth) {
    el.remove()
  }
  return hasAuth
}

export default {
  install(app) {
    app.directive('permission', {
      mounted(el, binding) {
        hasPermission(binding.value, el)
      }
    })
  }
}