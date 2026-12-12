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

// Each view's ghost button in the menu, from COLORS.md: primary (sky-400)
// for Tasks, green (green-600) for Export.
export const APP_VIEW_BUTTON_CLASS = {
  [APP_VIEWS.TASKS]: 'text-sky-400 hover:bg-sky-400/10 active:bg-sky-400/10',
  [APP_VIEWS.EXPORT]: 'text-green-600 hover:bg-green-600/10 active:bg-green-600/10',
}

// The view shown when the app starts.
export const DEFAULT_VIEW = APP_VIEWS.TASKS
