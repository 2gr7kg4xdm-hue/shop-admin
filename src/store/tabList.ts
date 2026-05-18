import { defineStore } from 'pinia'
import { ref } from 'vue'

interface TabItem {
  title: string,
  path: string

}
export const useTabListStore = defineStore('tabList', () => {
  const tabList = ref<TabItem[]>([])

  const setTabList = (list: TabItem[]) => {
    tabList.value = list
  }

  return {
    tabList,
    setTabList
  }
},
  {
    persist: true
  }
)
