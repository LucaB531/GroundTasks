<script setup>
import ViewHeader from '../components/navigation/ViewHeader.vue'
import NewTaskButton from '../components/tasks/NewTaskButton.vue'
import TaskList from '../components/tasks/TaskList.vue'

// The day's tasks, with the New task button on the right of the top bar.
</script>

<template>
  <ViewHeader>
    <NewTaskButton />
  </ViewHeader>
  <TaskList />
</template>
