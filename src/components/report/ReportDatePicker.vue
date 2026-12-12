<script setup>
import { computed, useTemplateRef } from 'vue'
import { parseDate } from '@internationalized/date'

// Date field of the Export view: type the date, or pick it from the calendar
// behind the calendar icon. The v-model is the app's "YYYY-MM-DD" string;
// Nuxt UI's date components work on CalendarDate, converted here.
const model = defineModel({ type: String, required: true })

const calendarDate = computed({
  get: () => (model.value ? parseDate(model.value) : undefined),
  // A half-typed date is undefined: keep the last full one.
  set: (value) => value && (model.value = value.toString()),
})

// British English: the date reads day/month/year and the calendar's weeks
// start on Monday.
const LOCALE = 'en-GB'

// The calendar opens under the date field's last segment (the year).
const inputDate = useTemplateRef('inputDate')
</script>

<template>
  <UInputDate ref="inputDate" v-model="calendarDate" :locale="LOCALE" size="xl" class="w-full">
    <template #trailing>
      <UPopover :reference="inputDate?.inputsRef[3]?.$el">
        <UButton color="neutral" variant="link" icon="i-lucide-calendar" aria-label="Pick a date" class="px-0" />
        <template #content>
          <UCalendar v-model="calendarDate" :locale="LOCALE" class="p-2" />
        </template>
      </UPopover>
    </template>
  </UInputDate>
</template>
