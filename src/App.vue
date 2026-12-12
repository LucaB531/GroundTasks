<script setup>
import { computed } from 'vue'
import { useAppMenu } from './composables/useAppMenu'
import { APP_VIEWS } from './constants/appViews'
import TasksView from './views/TasksView.vue'
import ExportView from './views/ExportView.vue'

// The view chosen in the menu. Each view shows the menu in its own top bar.
const VIEW_COMPONENT = {
  [APP_VIEWS.TASKS]: TasksView,
  [APP_VIEWS.EXPORT]: ExportView,
}

const { currentView } = useAppMenu()
const viewComponent = computed(() => VIEW_COMPONENT[currentView.value])
</script>

<template>
  <UApp>
    <!-- safe-area padding keeps it clear of the phone's notch. -->
    <main class="mx-auto w-full max-w-md space-y-4 p-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <component :is="viewComponent" />
    </main>
  </UApp>
</template>
