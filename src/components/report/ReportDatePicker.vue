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

// Primary (sky-400, COLORS.md) in place of Nuxt UI's neutral: the field's
// focus ring, the calendar icon, and the calendar's weekday names, today and
// the chosen day.
const FIELD_UI = { base: 'py-3 outline-sky-400/25 has-focus-visible:ring-sky-400' }
const CALENDAR_UI = {
  headCell: 'text-sky-400',
  cellTrigger:
    'outline-sky-400/25 data-selected:bg-sky-400 data-selected:text-neutral-950 data-today:not-data-selected:text-sky-400 data-highlighted:bg-sky-400/20 hover:not-data-selected:bg-sky-400/20',
}

// The calendar opens under the whole date field, centred and as wide as it.
const field = useTemplateRef('field')
</script>

<template>
  <!-- xl made 48px tall by py-3, like the buttons. -->
  <div ref="field">
    <UInputDate v-model="calendarDate" :locale="LOCALE" size="xl" :ui="FIELD_UI" class="w-full">
      <template #trailing>
        <UPopover
          :reference="field"
          :content="{ align: 'center', sideOffset: 8 }"
          :ui="{ content: 'w-(--reka-popper-anchor-width)' }"
        >
          <UButton color="neutral" variant="link" icon="i-lucide-calendar" aria-label="Pick a date" class="px-0 text-sky-400 hover:text-sky-400" />
          <template #content>
            <UCalendar v-model="calendarDate" :locale="LOCALE" size="lg" :ui="CALENDAR_UI" class="w-full p-3" />
          </template>
        </UPopover>
      </template>
    </UInputDate>
  </div>
</template>
