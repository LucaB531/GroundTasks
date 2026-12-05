<script setup>
// Start a new departure or arrival task.
</script>

<template>
  <section class="flex flex-1 flex-col space-y-4">
    <h1 class="text-center text-2xl font-bold">New Task</h1>
    <h3 class="text-center">Select Task Type.</h3>
    <!-- Just below the headings, centred across the screen. -->
    <div class="flex flex-col items-center gap-10 pt-8">
      <!-- `xl` is Nuxt's largest size: width, padding, text and icon go beyond it. -->
      <UButton
        label="Departure"
        :to="{ name: 'new-task-form', params: { type: 'departure' } }"
        icon="i-lucide-plane-takeoff"
        size="xl"
        variant="soft"
        class="w-72 justify-center py-8 text-xl text-highlighted"
        :ui="{ leadingIcon: 'size-8' }"
      />
      <UButton
        label="Arrival"
        :to="{ name: 'new-task-form', params: { type: 'arrival' } }"
        icon="i-lucide-plane-landing"
        size="xl"
        variant="soft"
        class="w-72 justify-center py-8 text-xl text-highlighted"
        :ui="{ leadingIcon: 'size-8' }"
      />
    </div>
  </section>
</template>
