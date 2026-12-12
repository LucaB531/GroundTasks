<script setup>
import SpeedDial from '../common/SpeedDial.vue'
import { useAppMenu } from '../../composables/useAppMenu'

// Menu button in the top left of every view (a SpeedDial in the left
// corner): it opens one ghost button per view (Tasks, Export…), each with its
// name on its right. The items and the current view come from useAppMenu,
// shared by every view.
const { menuItems, goTo } = useAppMenu()
</script>

<template>
  <!-- Nuxt UI's ghost xl button while closed (no background), its icon bigger than xl's (size-8, 32px, instead of size-6) with p-3 around it, so 56px across instead of 44px. ml-2 moves it 8px in from the page's left edge. -->
  <SpeedDial
    class="ml-2"
    icon="i-lucide-menu"
    label="Menu"
    :items="menuItems"
    side="left"
    variant="ghost"
    trigger-class="p-3"
    :trigger-ui="{ leadingIcon: 'size-8' }"
    @select="goTo"
  />
</template>
