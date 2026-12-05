<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useMediaQuery } from '@vueuse/core'
import SidebarNav from '../components/layout/SidebarNav.vue'

// App shell shared by every view: the sidebar plus the area where the
// current view (RouterView) is rendered.
// Below the `lg` breakpoint (every phone) Nuxt UI shows the sidebar as a
// slide-over menu; `offcanvas` + `inset` apply on wide screens.
const sidebarOpen = ref(false)

// On phones the sidebar covers the view: close it once a menu item is chosen.
// `64rem` is Nuxt UI's `lg` breakpoint, where the sidebar stops being a slide-over.
const isWideScreen = useMediaQuery('(min-width: 64rem)')
const route = useRoute()
watch(() => route.fullPath, () => {
  if (!isWideScreen.value) sidebarOpen.value = false
})
</script>

<template>
  <div class="flex min-h-dvh">
    <USidebar v-model:open="sidebarOpen" collapsible="offcanvas" variant="inset">
      <SidebarNav />
    </USidebar>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Temporary sidebar toggle: the menu button will be designed later. -->
      <div class="px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <UButton icon="i-lucide-menu" aria-label="Open menu" @click="sidebarOpen = !sidebarOpen" />
      </div>

      <!-- Fills the remaining height, so a view can use flex-1 to stretch to the bottom. -->
      <main class="mx-auto flex w-full max-w-md flex-1 flex-col p-4">
        <RouterView />
      </main>
    </div>
  </div>
</template>
