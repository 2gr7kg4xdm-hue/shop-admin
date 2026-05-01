<template>
  <div class="tag-nav" :style="{ left: appStore.asideWidth }">
    <el-tabs v-model="activeTab" type="card" class="demo-tabs" @tab-remove="removeTab" @tab-change="changeTab">
      <el-tab-pane :closable="item.path !== '/'" v-for="item in tabListStore.tabList" :key="item.path"
        :label="item.title" :name="item.path"></el-tab-pane>
    </el-tabs>

    <span class="tag-btn">
      <el-dropdown>
        <span class="el-dropdown-link">
          <el-icon>
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>Action 1</el-dropdown-item>
            <el-dropdown-item>Action 2</el-dropdown-item>
            <el-dropdown-item>Action 3</el-dropdown-item>
            <el-dropdown-item disabled>Action 4</el-dropdown-item>
            <el-dropdown-item divided>Action 5</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from '@/store/app'
import { useTabListStore } from '@/store/tabList'
import { useRoute, onBeforeRouteUpdate, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const tabListStore = useTabListStore()
const activeTab = ref(route.path)

// 确保后台首页始终在 tabList 里
if (!tabListStore.tabList.some(item => item.path === '/')) {
  tabListStore.tabList.unshift({ title: '后台首页', path: '/' })
}
// 删除标签导航
const removeTab = (removePath) => {
  const tabs = tabListStore.tabList
  let aTab = activeTab.value
  if(removePath === aTab) {
    tabs.forEach((item, index) => {
      if(removePath === item.path) {
        const nextTab = tabs[index + 1] || tabs[index - 1]
        if(nextTab) {
          aTab = nextTab.path
        }
      }
    })
  }
  activeTab.value = aTab
  const removedTabList = tabs.filter(item => item.path !== removePath)
  tabListStore.setTabList(removedTabList)
}
// 点击标签导航后,添加高亮并且跳转路由
const changeTab = (changePath) => {
  activeTab.value = changePath
  router.push(changePath)
}
// 添加标签导航
function addTab(tab) {
  const noTab = tabListStore.tabList.findIndex(item => item.path === tab.path)
  if (noTab === -1) {
    tabListStore.tabList.push(tab)
  }
}
onBeforeRouteUpdate((to, from) => {
  activeTab.value = to.path
  addTab({
    title: to.meta.title,
    path: to.path
  })
})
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
