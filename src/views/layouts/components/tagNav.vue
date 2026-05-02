<template>
  <div class="tag-nav" :style="{ left: appStore.asideWidth }">
    <el-tabs v-model="activeTab" type="card" class="demo-tabs" @tab-remove="removeTab" @tab-change="changeTab">
      <el-tab-pane :closable="item.path !== '/'" v-for="item in tabListStore.tabList" :key="item.path"
        :label="item.title" :name="item.path"></el-tab-pane>
    </el-tabs>

    <span class="tag-btn">
      <el-dropdown @command="handleClose">
        <span class="el-dropdown-link">
          <el-icon>
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="clearOther">关闭其他</el-dropdown-item>
            <el-dropdown-item command="clearAll">全部关闭</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </span>
  </div>
</template>

<script setup>
import { useTabList } from '@/conposables/useTabList'
import { useAppStore } from '@/store/app'
import { useTabListStore } from '@/store/tabList'
const tabListStore = useTabListStore()
const appStore = useAppStore()
const {
  activeTab,
  removeTab,
  changeTab,
  handleClose
} = useTabList()
</script>

<style scoped>
.tag-nav {
  @apply fixed flex items-center bg-gray-100 px-2;
  top: 64px;
  height: 40px;
  right: 0;
  z-index: 100;
  overflow: hidden;
}

.tag-btn {
  @apply flex items-center ml-auto justify-center px-2 rounded bg-gray-50;
  height: 32px;
}

.el-tabs {
  flex: 1;
  overflow: hidden;
}

:deep(.el-tabs__header) {
  border: 0 !important;
  @apply mb-0;
}

:deep(.el-tabs__nav) {
  border: 0;
}

:deep(.el-tabs__item) {
  border: 0 !important;
  height: 32px;
  line-height: 32px;
  @apply bg-white mx-1 rounded;
}

:deep(.el-tabs__nav-next),
:deep(.el-tabs__nav-prev) {
  height: 32px;
  line-height: 32px;
}
</style>
