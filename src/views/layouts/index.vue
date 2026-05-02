<template>
  <el-container>
    <el-header>
      <Header></Header>
    </el-header>
    <el-container>
      <el-aside :style="{ width: appStore.asideWidth }">
        <Aside></Aside>
      </el-aside>
      <el-main>
        <TagNav></TagNav>
        <!-- 主体内容，路由出口 -->
        <router-view v-slot="{ Component }">
          <keep-alive :max="10">
            <component :is="Component"></component>
          </keep-alive>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import Header from './components/header.vue'
import Aside from './components/aside.vue'
import TagNav from './components/tagNav.vue'
import { useAppStore } from '@/store/app.js'
const appStore = useAppStore()
</script>

<style>
.el-aside {
  transition: all .3s;
}
.el-main {
  padding-top: 60px;
}
</style>