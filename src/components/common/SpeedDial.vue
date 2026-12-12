<script setup>
import { computed, ref } from 'vue'

// A button in a corner of the top bar that opens a set of round buttons.
// Tapping it dims the whole page and turns it into a solid grey X, while the
// round buttons spring out of it, one after the other, down and towards the
// middle of the screen, a little apart, each with its name in white beside
// it (on the side towards the middle). Tapping one emits `select` with its
// key and puts them back; so does tapping the X or the dimmed page.
// Used by the menu (top left) and the New task button (top right).
//
// - icon, label: the button's icon and its name for screen readers.
// - items: [{ key, label, text, icon, class, disabled }]: `label` is read by
//   screen readers, `text` is shown beside the button, `class` holds the
//   button's color classes (COLORS.md).
// - side: the corner it sits in, 'left' or 'right'.
// - rotate: the icon turns 45° into the X (made for a +) instead of being
//   swapped for an X.
// - triggerClass: the button's shape and size; triggerColor: its color
//   classes while closed (Nuxt UI's default when empty).
// - triggerUi: Nuxt UI `ui` for the button (e.g. the icon's size).
// - variant: the button's Nuxt UI variant (subtle or ghost…), kept for the
//   X: a ghost X is a light X with no background; any other is Nuxt UI's
//   neutral of that variant (grey). The buttons it opens are always ghost.
// Every button has Nuxt UI's usual rounded corners.
const props = defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  items: { type: Array, required: true },
  side: { type: String, default: 'right', validator: (value) => ['left', 'right'].includes(value) },
  rotate: { type: Boolean, default: false },
  triggerClass: { type: String, default: '' },
  triggerColor: { type: String, default: '' },
  triggerUi: { type: Object, default: () => ({}) },
  variant: { type: String, default: 'soft' },
})
const emit = defineEmits(['select'])

const expanded = ref(false)

// Above the rest of the page (and the other corner's button) from opening
// until the dimmed page has faded out.
const raised = ref(false)
function open() {
  raised.value = true
  expanded.value = true
}
function close() {
  expanded.value = false
}
function toggle() {
  expanded.value ? close() : open()
}

function choose(item) {
  close()
  emit('select', item.key)
}

// Where each button lands, from the corner button (px), and its delay: each
// one 100px further down and 48px further towards the middle, 80ms after the
// one before.
const STEP_X = 48
const STEP_Y = 100
const STEP_DELAY = 80
const placedItems = computed(() => {
  const towardsMiddle = props.side === 'right' ? -1 : 1
  return props.items.map((item, index) => ({
    ...item,
    x: towardsMiddle * STEP_X * (index + 1),
    y: STEP_Y * (index + 1),
    delay: STEP_DELAY * index,
  }))
})

// The X: on a ghost button a light X with no background; otherwise Nuxt UI's
// own neutral (grey) for the variant, so no color classes.
const xClass = computed(() => (props.variant === 'ghost' ? 'text-neutral-100' : ''))
// relative: drawn above the dimmed page, like the round buttons.
const buttonClass = computed(() => [
  'relative transition-colors duration-300',
  props.triggerClass,
  expanded.value ? xClass.value : props.triggerColor,
])
// Icon motion, over the same 300ms as the background and the dimmed page.
// rotate: the one icon turns 45°. Otherwise both icons sit in the same spot
// and cross over at the same time, with no gap: the icon turns 90° and
// shrinks away while the X turns in from -90° and grows to full size.
const ICON_MOTION = 'transition-[rotate,scale,opacity] duration-300 ease-out'
const rotateClass = computed(() => [ICON_MOTION, expanded.value && 'rotate-45'])
const iconOutClass = computed(() => ['absolute inset-0 size-full', ICON_MOTION, expanded.value && 'rotate-90 scale-50 opacity-0'])
const xInClass = computed(() => ['absolute inset-0 size-full', ICON_MOTION, !expanded.value && '-rotate-90 scale-50 opacity-0'])
</script>

<template>
  <div :class="['relative', raised && 'z-50']">
    <!-- Dims and blurs the whole page while the buttons are out; tapping it puts them back. -->
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-300 ease-in"
      leave-to-class="opacity-0"
      @after-leave="raised = false"
    >
      <div v-if="expanded" class="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm" @click="close" />
    </Transition>

    <!-- Each button, with its name, starts on the corner button at half size, then springs to its place (a little past it and back), fading in; going back is quicker. -->
    <TransitionGroup
      enter-active-class="transition-[translate,scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
      enter-from-class="translate-x-0! translate-y-0! scale-50 opacity-0"
      leave-active-class="transition-[translate,scale,opacity] duration-250 ease-in"
      leave-to-class="translate-x-0! translate-y-0! scale-50 opacity-0"
    >
      <!-- The name on the side towards the middle, in white, then the round icon-only button (72px: xl with p-4 and a size-10 icon); on top of the corner button until they move to their place. -->
      <div
        v-for="item in expanded ? placedItems : []"
        :key="item.key"
        :class="[
          'absolute top-0 flex items-center gap-3 translate-x-(--x) translate-y-(--y)',
          side === 'right' ? 'right-0' : 'left-0 flex-row-reverse',
        ]"
        :style="{ '--x': `${item.x}px`, '--y': `${item.y}px`, transitionDelay: `${item.delay}ms` }"
      >
        <span class="text-sm font-bold text-white" aria-hidden="true">{{ item.text }}</span>
        <UButton
          :icon="item.icon"
          :aria-label="item.label"
          :disabled="item.disabled"
          color="neutral"
          variant="ghost"
          size="xl"
          :ui="{ leadingIcon: 'size-10' }"
          :class="['p-4', item.class]"
          @click="choose(item)"
        />
      </div>
    </TransitionGroup>

    <!-- The button; relative: drawn above the dimmed page. -->
    <div :class="['relative flex items-center gap-3', side === 'left' && 'flex-row-reverse']">
      <UButton
        :aria-label="expanded ? 'Close' : label"
        :aria-expanded="expanded"
        color="neutral"
        :variant="variant"
        size="xl"
        :ui="triggerUi"
        :class="buttonClass"
        @click="toggle"
      >
        <!-- The icon in the usual leading spot: a + turns into the X; any other icon crosses over with the X, both in the same spot. -->
        <template #leading="{ ui }">
          <UIcon v-if="rotate" :name="icon" :class="ui.leadingIcon({ class: [triggerUi.leadingIcon, rotateClass] })" />
          <span v-else :class="ui.leadingIcon({ class: [triggerUi.leadingIcon, 'relative'] })">
            <UIcon :name="icon" :class="iconOutClass" />
            <UIcon name="i-lucide-x" :class="xInClass" />
          </span>
        </template>
      </UButton>
    </div>
  </div>
</template>
