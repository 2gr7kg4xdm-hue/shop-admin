<template>
  <div class="f-header">
    <span class="logo">
      <el-icon size="25" class="mr-2"><eleme-filled /></el-icon>
      帝莎编程
    </span>
    <el-icon class="icon-btn">
      <Fold />
    </el-icon>
    <el-tooltip effect="dark" content="刷新" placement="bottom">
      <el-icon @click="handleFresh" class="icon-btn">
        <Refresh />
      </el-icon>
    </el-tooltip>
    <div class="ml-auto flex items-center">
      <el-tooltip v-if="!isFullscreen" effect="dark" content="全屏" placement="bottom">
        <el-icon @click="toggle" class="icon-btn">
          <FullScreen />
        </el-icon>
      </el-tooltip>
      <el-tooltip v-else effect="dark" content="退出全屏" placement="bottom">
        <el-icon @click="toggle" class="icon-btn">
          <Aim />
        </el-icon>
      </el-tooltip>
      <el-dropdown class="dropdown" @command="handleCommand">
        <span class="flex items-center justify-center">
          <el-avatar class="mr-2" :size="25" :src="userStore.userInfo.data.avatar" />
          {{ userStore.userInfo.data.username }}
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="rePassword">修改密码</el-dropdown-item>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { getLogoutAPI } from '@/api/manager'
import { showModel, toast } from '@/utils/message'
import { useUserStore } from '@/store/user.js'
import { useRouter } from 'vue-router'
const userStore = useUserStore()
const router = useRouter()
import { useFullscreen } from '@vueuse/core'
const { isFullscreen, toggle } = useFullscreen()
const handleCommand = (c) => {
  switch (c) {
    case 'rePassword':
    console.log('修改密码')
    break;
    case 'logout':
    // 退出登录
    logout()
    break;
  }
}
// 刷新页面
const handleFresh = () => {
  location.reload()
}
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

<style scoped>
.f-header {
  @apply fixed top-0 left-0 right-0 z-50 bg-indigo-700 text-gray-50 flex items-center shadow;
  height: 64px;
}
.logo {
  width: 250px;
  @apply flex justify-center items-center font-sans text-xl font-thin text-indigo-100;
}
.f-header .icon-btn {
  @apply flex justify-center items-center;
  height: 64px;
  width: 42px;
  cursor: pointer;
}
.f-header .icon-btn:hover {
  @apply bg-indigo-600;
}
.f-header .dropdown {
  height: 64px;
  @apply flex justify-center items-center text-indigo-50 mx-5;
  cursor: pointer;
}
</style>