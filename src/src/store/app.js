import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const asideWidth = ref('250px')

  const setAsideWidth = (width) => {
    asideWidth.value = asideWidth.value === '250px' ? '64px' : '250px'
  }

  return { 
    asideWidth, 
    setAsideWidth
   }
})
