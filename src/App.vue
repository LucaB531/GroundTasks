<script setup>
import NewTaskButton from './components/tasks/NewTaskButton.vue'
import TaskList from './components/tasks/TaskList.vue'
</script>

<template>
  <UApp>
    <!-- Single page. safe-area padding keeps it clear of the phone's notch. -->
    <main class="mx-auto w-full max-w-md space-y-4 p-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <!-- Top bar: the New task button on the right. -->
      <div class="flex justify-end">
        <NewTaskButton />
      </div>
      <TaskList />
    </main>
  </UApp>
</template>
