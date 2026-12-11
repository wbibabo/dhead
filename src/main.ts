import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 按需注册 Element Plus 组件，避免整包 JS/CSS 进入首屏
import {
  ElAlert,
  ElBreadcrumb,
  ElBreadcrumbItem,
  ElButton,
  ElCard,
  ElContainer,
  ElDialog,
  ElFooter,
  ElHeader,
  ElInputNumber,
  ElMain,
  ElMenu,
  ElMenuItem,
  ElPageHeader,
  ElTooltip,
} from 'element-plus'

import 'element-plus/es/components/alert/style/css'
import 'element-plus/es/components/breadcrumb/style/css'
import 'element-plus/es/components/breadcrumb-item/style/css'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/card/style/css'
import 'element-plus/es/components/container/style/css'
import 'element-plus/es/components/dialog/style/css'
import 'element-plus/es/components/footer/style/css'
import 'element-plus/es/components/header/style/css'
import 'element-plus/es/components/input-number/style/css'
import 'element-plus/es/components/main/style/css'
import 'element-plus/es/components/menu/style/css'
import 'element-plus/es/components/menu-item/style/css'
import 'element-plus/es/components/page-header/style/css'
import 'element-plus/es/components/tooltip/style/css'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/message-box/style/css'

import { router } from './components/router.ts'

const app = createApp(App)

const components = [
  ElAlert,
  ElBreadcrumb,
  ElBreadcrumbItem,
  ElButton,
  ElCard,
  ElContainer,
  ElDialog,
  ElFooter,
  ElHeader,
  ElInputNumber,
  ElMain,
  ElMenu,
  ElMenuItem,
  ElPageHeader,
  ElTooltip,
]

components.forEach((component) => app.use(component))

app.use(router).mount('#app')
