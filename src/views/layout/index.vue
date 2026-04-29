<template>
  <div>首页</div>
  <el-button @click="logout">退出登录</el-button>
</template>

<script setup>
import { getLogoutAPI } from '@/api/manager'
import { showModel, toast } from '@/utils/message'
import { useUserStore } from '@/store/user.js'
import { useRouter } from 'vue-router'
const router = useRouter()
const userStore = useUserStore()
const logout = () => {
  showModel('你确定要退出登录吗').then(() => {
    getLogoutAPI().finally(() => {
      // 清除token和管理员信息
      userStore.logoutClear()
      // 跳转登录页
      router.push('/login')
      // 提示登录成功
      toast('退出登录成功')
    })
  }).catch(() => {
  })
}
</script>

