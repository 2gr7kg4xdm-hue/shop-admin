import 'virtual:windi.css'
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import './style.css'
import 'element-plus/dist/index.css'
import { router } from './router'
import App from './App.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import '@/router/permission.js'
import 'nprogress/nprogress.css'
import permisssion from '@/directives/permisssion'
const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
const pinia = createPinia()
// 挂载持久化插件
pinia.use(piniaPluginPersistedstate)
app.use(permisssion)
app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
