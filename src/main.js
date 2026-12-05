import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import { router } from './router'
import { useTasksStore } from './stores/tasks'
import './assets/main.css'

const pinia = createPinia()

createApp(App)
  .use(pinia)
  .use(router)
  .use(ui)
  .mount('#app')

// Load the stored tasks, so the menu and views show them after a restart.
useTasksStore(pinia).loadTasks()
