import { ref } from 'vue'
import { useTabListStore } from '@/store/tabList'
import { useRoute, onBeforeRouteUpdate, useRouter } from 'vue-router'

export function useTabList() {
  const route = useRoute()
  const router = useRouter()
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
    if (removePath === aTab) {
      tabs.forEach((item, index) => {
        if (removePath === item.path) {
          const nextTab = tabs[index + 1] || tabs[index - 1]
          if (nextTab) {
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
  onBeforeRouteUpdate((to) => {
    activeTab.value = to.path
    addTab({
      title: to.meta.title,
      path: to.path
    })
  })
  // 关闭其他和全部关闭功能
  const handleClose = (commandValue) => {
    let tabList = ref([])
    // 全部关闭
    if (commandValue === 'clearAll') {
      activeTab.value = '/'
      tabList.value = [{
        title: '后台首页',
        path: '/'
      }]
    }
    // 关闭其他
    if (commandValue === 'clearOther') {
      tabList.value = tabListStore.tabList.filter(item => item.path === '/' || item.path === activeTab.value)
    }
    tabListStore.setTabList(tabList)
  }
  return {
    activeTab,
    removeTab,
    changeTab,
    handleClose
  }
}