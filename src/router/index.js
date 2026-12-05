import { createRouter, createWebHashHistory } from 'vue-router'
import NewTaskView from '../views/NewTaskView.vue'

// Hash history: works on GitHub Pages without server-side rewrites.
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'new-task', component: NewTaskView },
    { path: '/completed', name: 'completed-tasks', component: () => import('../views/CompletedTasksView.vue') },
    { path: '/export', name: 'export', component: () => import('../views/ExportView.vue') },
    { path: '/task/:id', name: 'task', component: () => import('../views/TaskDetailView.vue'), props: true },
  ],
})
