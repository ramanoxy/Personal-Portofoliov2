<script setup lang="ts">
import { computed } from 'vue'
import type { TechStackItem } from '~/utils/content'

const props = defineProps<{
  items: TechStackItem[]
}>()

const firstRow = computed(() => {
  const half = Math.ceil(props.items.length / 2)
  return props.items.slice(0, half)
})

const secondRow = computed(() => {
  const half = Math.ceil(props.items.length / 2)
  const rest = props.items.slice(half)
  return rest.length > 0 ? rest : firstRow.value
})
</script>

<template>
  <div class="marquee-wrapper space-y-2.5 overflow-hidden py-1">
    <div class="flex w-max animate-marquee gap-2.5">
      <template v-for="loop in 2" :key="`r1-${loop}`">
        <span
          v-for="item in firstRow"
          :key="`r1-${loop}-${item.name}`"
          class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-dashed border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-[#0ea5e9]" aria-hidden="true" />
          {{ item.name }}
        </span>
      </template>
    </div>

    <div class="flex w-max animate-marquee-reverse gap-2.5">
      <template v-for="loop in 2" :key="`r2-${loop}`">
        <span
          v-for="item in secondRow"
          :key="`r2-${loop}-${item.name}`"
          class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-dashed border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600" aria-hidden="true" />
          {{ item.name }}
        </span>
      </template>
    </div>
  </div>
</template>
