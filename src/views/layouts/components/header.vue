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
  <!-- 修改密码抽屉 -->
  <el-drawer v-model="showDrawer" title="修改密码" :close-on-click-modal="false" size="45%">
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
      <el-form-item>
        <el-button :loading="loading" @click="onSubmit" type="primary">提交</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<script setup>
import { getLogoutAPI, updatePasswordAPI } from '@/api/manager'
import { showModel, toast } from '@/utils/message'
import { useUserStore } from '@/store/user.js'
import { useRouter } from 'vue-router'
const userStore = useUserStore()
const router = useRouter()
import { useFullscreen } from '@vueuse/core'
const { isFullscreen, toggle } = useFullscreen()
import { ref } from 'vue'
const form = ref({
  oldpassword: '',
  password: '',
  repassword: ''
})
// 登录按钮加载状态
const loading =
  ref(false)
// 创建规则对象
const rules = {
  oldpassword: [
    { required: true, message: '旧密码不能为空', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '新密码不能为空', trigger: 'blur' },
    { min: 3, max: 5, message: '密码长度3-5个字符', trigger: 'blur' },
  ],
  repassword: [
    { required: true, message: '确认密码不能为空', trigger: 'blur' },
    { min: 3, max: 5, message: '密码长度3-5个字符', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.value.password) {
          callback(new Error('两次密码输入不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    },
  ]
}
// 创建表单对象
const formRef = ref(null)
// 点击登录时表单校验
const onSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (!valid) {
      return false
    } else {
      loading.value = true
      try {
        await updatePasswordAPI(form.value)
        // 提示修改密码成功
        toast('修改密码成功')
        // 清除token和管理员信息
        userStore.logoutClear()
        // 跳转登录页
        router.push('/login')
      } catch (error) {
        toast(error?.response?.data?.msg || '请求失败', 'error')
      } finally {
        loading.value = false
      }
    }
  })
}
// 修改密码
const showDrawer = ref(false)
const handleCommand = (c) => {
  switch (c) {
    case 'rePassword':
      showDrawer.value = true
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