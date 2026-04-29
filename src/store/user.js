import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 声明state数据
  const token = ref('')
  const  userInfo = ref({})
  // 声明action
  const setToken = (val) => {
    token.value = val
  }
  const setUserInfo = (info) => {
    userInfo.value = info
  }
  // 退出登录，清空数据
  const logoutClear = () => {
    userInfo.value = {}
    token.value = ''
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    logoutClear
  }
}, {
  // 开启持久化
  persist: true
}
)