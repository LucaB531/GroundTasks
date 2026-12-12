// The app's views, in the order the menu lists them. To add a view: add it
// here, create its component in src/views and register it in App.vue.
export const APP_VIEWS = {
  TASKS: 'tasks',
  EXPORT: 'export',
}

export const APP_VIEW_LABEL = {
  [APP_VIEWS.TASKS]: 'Tasks',
  [APP_VIEWS.EXPORT]: 'Export',
}

export const APP_VIEW_ICON = {
  [APP_VIEWS.TASKS]: 'i-lucide-list-checks',
  [APP_VIEWS.EXPORT]: 'i-lucide-file-down',
}

// The view shown when the app starts.
export const DEFAULT_VIEW = APP_VIEWS.TASKS
