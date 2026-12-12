<script setup>
import ViewHeader from '../components/navigation/ViewHeader.vue'
import NewTaskButton from '../components/tasks/NewTaskButton.vue'
import TaskList from '../components/tasks/TaskList.vue'

// The day's tasks, with the New task button on the right of the top bar.
</script>

<template>
  <!-- mb-8: twice the page's usual gap (space-y-4) between the top bar and the tasks. -->
  <ViewHeader class="mb-8">
    <NewTaskButton />
  </ViewHeader>
  <TaskList />
</template>
