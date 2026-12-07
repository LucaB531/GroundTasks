<script setup>
import TaskList from './components/tasks/TaskList.vue'
</script>

<template>
  <UApp>
    <!-- Single page. safe-area padding keeps it clear of the phone's notch. -->
    <main class="mx-auto w-full max-w-md p-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <TaskList />
    </main>
  </UApp>
</template>
