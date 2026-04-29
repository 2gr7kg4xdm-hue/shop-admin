<template>
  <el-row class="login-container">
    <el-col :lg="16" :md="12" class="left">
      <div>
        <div class="title">欢迎光临</div>
        <div class="desc">此站点是《vue3 + vite实战商城后台开发》视频课程的演示地址</div>
      </div>
    </el-col>
    <el-col :lg="8" :md="12" class="right">
      <h2 class="title">欢迎回来</h2>
      <div class="sub-title">
        <span class="line"></span>
        <span>账号密码登录</span>
        <span class="line"></span>
      </div>
      <el-form ref="formRef" :rules="rules" :model="form" class="w-250px" @keyup.enter="onSubmit">
        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名">
            <template #prefix>
              <el-icon>
                <User />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="form.password" placeholder="请输入密码" type="password" show-password>
            <template #prefix>
              <el-icon>
                <Lock />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button :loading="loading" @click="onSubmit" type="primary" round class="w-250px bg-[#626aef] hover:bg-[#5560d6]">登 录</el-button>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<script setup>
import { ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getLoginAPI, getManagerInfoAPI } from '@/api/manager.js'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'
import useStore from 'element-plus/es/components/table/src/store/index.mjs'
const userStore = useUserStore()
const router = useRouter()
const form = ref({
  username: '',
  password: ''
})
// 登录按钮加载状态
const loading =
 ref(false)
// 创建规则对象
const rules = {
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { min: 3, max: 5, message: '密码长度3-5个字符', trigger: 'blur' },
  ]
}
// 创建表单对象
const formRef = ref(null)
// 点击登录时表单校验
const onSubmit = () => {
  formRef.value.validate(async (valid) => {
    if(!valid) {
      return false
    } else {
      loading.value = true
      try {
        const res = await getLoginAPI(form.value)
        // 登录成功提示
        toast('登录成功')
        // 存储token
        // 获取管理员信息
        userStore.setToken(res.data.token)
        const res2 = await getManagerInfoAPI()
        userStore.setUserInfo(res2)
        // 跳转首页
        router.replace('/')
      } catch (error) {
        toast(error?.response?.data?.msg || '请求失败', 'error')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
.login-container {
  @apply min-h-screen;
}
.login-container .left,
.login-container .right {
  @apply bg-indigo-500 flex items-center justify-center;
}
.left .title {
  @apply font-bold text-5xl text-white mb-4;
}
.left .desc {
  @apply text-gray-200 text-sm;
}
.login-container .right {
  @apply bg-gray-50 flex-col;
}
.right .title {
  @apply font-bold text-3xl text-gray-800;
}
.right .sub-title {
  @apply flex items-center justify-center space-x-2 my-5 text-gray-300;
}
.right .sub-title .line {
  @apply h-px w-16 bg-gray-200;
}
</style>