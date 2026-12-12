<script setup>
import AppMenu from './AppMenu.vue'

// Top bar of every view: the menu on the left, the view's own buttons
// (passed in the default slot) on the right.
</script>

<template>
  <div class="flex items-center justify-between">
    <AppMenu />
    <slot />
  </div>
</template>
