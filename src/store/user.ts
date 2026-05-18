import { defineStore } from 'pinia'
import { ref } from 'vue'

interface UserInfo {
  id: number,
  username: string,
  menus: string[],
  ruleNames: string[]
}
export const useUserStore = defineStore('user', () => {
  // 声明state数据
  const token = ref('')
  const userInfo = ref<UserInfo>({} as UserInfo)
  // 声明action
  const setToken = (val: string) => {
    token.value = val
  }
  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info
  }
  // 退出登录，清空数据
  const logoutClear = () => {
    userInfo.value = {} as UserInfo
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