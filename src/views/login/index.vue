<template>
  <el-row class="min-h-screen">
    <el-col :lg="16" :md="12" class=" bg-indigo-500 flex items-center justify-center">
      <div>
        <div class="font-bold text-5xl text-white mb-4">欢迎光临</div>
        <div class="text-gray-200 text-sm">此站点是《vue3 + vite实战商城后台开发》视频课程的演示地址</div>
      </div>
    </el-col>
    <el-col :lg="8" :md="12" class=" bg-gray-50 flex items-center justify-center flex-col">
      <h2 class="font-bold text-3xl text-gray-800">欢迎回来</h2>
      <div class="flex items-center justify-center space-x-2 my-5">
        <span class="h-px w-16 bg-gray-200"></span>
        <span class="h-px w-16 bg-gray-200"></span>
        <span class="text-gray-300">账号密码登录</span>
        <span class="h-px w-16  bg-gray-200"></span>
      </div>
      <el-form :model="form" class="w-250px">
        <el-form-item>
          <el-input v-model="form.username" placeholder="请输入用户名">
            <template #prefix>
              <el-icon>
                <User />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" placeholder="请输入密码">
            <template #prefix>
              <el-icon>
                <Lock />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit" round color="#626aef" class="w-250px">登 录</el-button>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<script setup>
import { reactive } from 'vue'
const form = reactive({
  username: '',
  password: ''
})

const onSubmit = () => {
  console.log('submit!')
}
</script>