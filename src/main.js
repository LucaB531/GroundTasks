import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import { useTasksStore } from './stores/tasks'
// Titillium Web, bundled with the app so it works offline; used on the task card.
import '@fontsource/titillium-web/400.css'
import '@fontsource/titillium-web/700.css'
import './assets/main.css'

const pinia = createPinia()

createApp(App)
  .use(pinia)
  .use(ui)
  .mount('#app')

// Load the stored tasks, so the list shows them after a restart.
useTasksStore(pinia).loadTasks()
