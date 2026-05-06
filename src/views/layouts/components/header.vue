<template>
  <div class="f-header">
    <span class="logo">
      <el-icon size="25" class="mr-2"><eleme-filled /></el-icon>
      帝莎编程
    </span>
    <el-icon @click="appStore.setAsideWidth" class="icon-btn">
      <Fold v-if="appStore.asideWidth === '250px'" />
      <Expand v-else />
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
          <el-avatar class="mr-2" :size="25" :src="userStore.userInfo.data?.avatar" />
          {{ userStore.userInfo.data?.username }}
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
  <form-drawer ref="formDrawerRef" title="修改密码" destroy-on-close @submit="onSubmit">
    <el-form ref="formRef" :rules="rules" :model="form" @keyup.enter="onSubmit" label-width="80px" size="small">
      <el-form-item prop="oldpassword" label="旧密码">
        <el-input type="password" show-password v-model="form.oldpassword" placeholder="请输入旧密码">
        </el-input>
      </el-form-item>
      <el-form-item label="新密码" prop="password">
        <el-input v-model="form.password" placeholder="请输入新密码" type="password" show-password>
        </el-input>
      </el-form-item>
      <el-form-item label="确认密码" prop="repassword">
        <el-input v-model="form.repassword" placeholder="请输入确认密码" type="password" show-password>
        </el-input>
      </el-form-item>
    </el-form>
  </form-drawer>
</template>

<script setup>
import { useUserStore } from '@/store/user.js'
import { useAppStore } from '@/store/app.js'
import { useRepassoword, useLogout } from '@/composables/UsePassword'
import FormDrawer from '@/components/FormDrawer.vue'
import { useFullscreen } from '@vueuse/core'
const userStore = useUserStore()
const appStore = useAppStore()
const { isFullscreen, toggle } = useFullscreen()
const { form,
  rules,
  formRef,
  onSubmit,
  formDrawerRef,
  openRepasswordDrawer } = useRepassoword()
  const { logout } = useLogout()
const handleCommand = (c) => {
  switch (c) {
    case 'rePassword':
      // 显示修改密码抽屉
      openRepasswordDrawer()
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