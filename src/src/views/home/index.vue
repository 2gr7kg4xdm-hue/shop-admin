<template>
  <div class="home">
    <el-card shadow="never">
      <div class="welcome">
        <h2>欢迎来到后台管理系统</h2>
        <p>请从左侧菜单选择功能进行操作</p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  @apply p-0;
}
.welcome {
  @apply text-center py-12;
}
.welcome h2 {
  @apply text-2xl text-gray-700 mb-4;
}
.welcome p {
  @apply text-gray-400;
}
</style>
