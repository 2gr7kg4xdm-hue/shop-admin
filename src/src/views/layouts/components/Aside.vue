<template>
  <div :style="{ width: appStore.asideWidth }" class="f-menu">
    <el-menu :collapse="isCollapse" :unique-opened="true" :collapse-transition="false" router
      :default-active="route.path" class="border-0">
      <template v-for="(item, index) in asideMenus" :key="index">
        <el-sub-menu v-if="item.child && item.child.length > 0" :index="item.name">
          <template #title>
            <el-icon>
              <component :is="capitalize(item.icon)"></component>
            </el-icon>
            <span>{{ item.name }}</span>
          </template>
          <el-menu-item v-for="(item2, index2) in item.child" :index="item2.frontpath">
            <el-icon>
              <component :is="capitalize(item2.icon)"></component>
            </el-icon>
            <span>{{ item2.name }}</span>
          </el-menu-item>
        </el-sub-menu>

        <el-menu-item v-else :index="item.frontpath">
          <el-icon>
            <component :is="capitalize(item.icon)"></component>
          </el-icon>
          <span>{{ item.name }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>
<script setup>
import { useAppStore } from '@/store/app.js'
import { useUserStore } from '@/store/user.js'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
const appStore = useAppStore()
const userStore = useUserStore()
const route = useRoute()
// 侧边菜单数据（来自后端）
const asideMenus = computed(() => userStore.userInfo.data?.menus || [])
const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1) || ''
// 是否折叠
const isCollapse = computed(() => !(appStore.asideWidth === '250px')) 
</script>
<style>
.f-menu {
  transition: all 0.3s;
  scrollbar-width: none;
  @apply bg-gray-50 fixed left-0 bottom-0 z-50;
  top: 64px;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 2px 0 8px 0 rgb(29 35 41 / 5%);
}

.f-menu::-webkit-scrollbar {
  width: 0;
}
</style>