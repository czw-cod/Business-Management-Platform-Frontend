import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import SvgIcon from './components/SvgIcon.vue'
import 'virtual:svg-icons-register'
import App from './App.vue'
import {router} from './router/index'
import 'element-plus/theme-chalk/dark/css-vars.css'
import pinia from './store'
import './router/permission'
import * as ElementPlusIconsVue from '@element-plus/icons-vue' //全局引入全部el图标组件


const app=createApp(App)
app.use(ElementPlus, {
    locale: zhCn,
  })
app.use(router)
app.use(pinia)
//for：使用规则
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.component('SvgIcon',SvgIcon)
app.mount('#app')
