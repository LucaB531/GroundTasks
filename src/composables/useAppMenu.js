import { computed, ref } from 'vue'
import { APP_VIEWS, APP_VIEW_BUTTON_CLASS, APP_VIEW_ICON, APP_VIEW_LABEL, DEFAULT_VIEW } from '../constants/appViews'

// Which view is shown. Declared outside the function, so every caller shares
// the same state: the menu changes it and App.vue shows the matching view.
const currentView = ref(DEFAULT_VIEW)

// Navigation between the app's views, without a router: the app is a single
// page, and a view is chosen from the menu.
export function useAppMenu() {
  function goTo(view) {
    currentView.value = view
  }

  // One item per view, in the shape SpeedDial expects. The current view is
  // disabled, since choosing it would do nothing.
  const menuItems = computed(() =>
    Object.values(APP_VIEWS).map((view) => ({
      key: view,
      text: APP_VIEW_LABEL[view],
      label: APP_VIEW_LABEL[view],
      icon: APP_VIEW_ICON[view],
      class: APP_VIEW_BUTTON_CLASS[view],
      disabled: view === currentView.value,
    })),
  )

  return { currentView, goTo, menuItems }
}
