import { createApp } from 'vue'
import App from './App.vue'
import registerGlobalComponents from './global-components'
import setupPlugins from './plugins'

import '@/styles/index.scss'

const app = createApp(App)

setupPlugins(app)
registerGlobalComponents(app)

app.mount('#app')
