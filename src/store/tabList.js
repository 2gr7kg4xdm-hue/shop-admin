import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTabListStore = defineStore('tabList', () => {
  const tabList = ref([])

  const setTabList = (list) => {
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
