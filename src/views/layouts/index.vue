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
          <transition name="fade" mode="out-in">
           <keep-alive :max="10">
              <component :is="Component"></component>
            </keep-alive>
          </transition>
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
/* 进入之前 */
.fade-enter-from {
  opacity: 0;
}
/* 进入之后 */
.fade-enter-to {
  opacity: 1;
}
/* 离开之前 */
.fade-leave-from {
  opacity: 1;
}
/* 离开之后 */
.fade-leave-to {
  opacity: 0;
}
.fade-enter-active,
.fade-from-active {
  transition: all .3s;
}
.fade-enter-active {
  transition-delay: .3s;
}
</style>