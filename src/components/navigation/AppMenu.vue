<script setup>
import { useAppMenu } from '../../composables/useAppMenu'

// Menu button that opens the list of views (Tasks, Export, ...). The items
// and the current view come from useAppMenu, shared by every view.
const { menuItems } = useAppMenu()

// Sized for a phone: the largest size, plus a wider list with more space
// around and between the items, so they are easy to tap.
const menuUi = {
  content: 'min-w-48',
  group: 'p-2 space-y-1',
  item: 'p-3 gap-3',
}
</script>

<template>
  <UDropdownMenu :items="menuItems" size="xl" :ui="menuUi">
    <UButton
      icon="i-lucide-menu"
      aria-label="Menu"
      variant="soft"
      size="xl"
    />
  </UDropdownMenu>
</template>
