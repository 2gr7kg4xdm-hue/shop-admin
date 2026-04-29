<template>
  <el-container>
    <el-header>
      <Header></Header>
    </el-header>
    <el-container>
      <el-aside>
        <Aside></Aside>
      </el-aside>
      <el-main>
        <TagNav></TagNav>
        <!-- 主体内容，路由出口 -->
        <router-view></router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import Header from './components/header.vue'
import Aside from './components/aside.vue'
import TagNav from './components/tagNav.vue'
</script>