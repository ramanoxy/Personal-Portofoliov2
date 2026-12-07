<script setup lang="ts">
import { computed, reactive } from 'vue'
import UiIcon from '~/components/UiIcon.vue'
import type { TechStackItem } from '~/utils/content'
import { getTechLogoUrl } from '~/utils/techIcons'

const props = defineProps<{
  items: TechStackItem[]
}>()

const failedIcons = reactive<Record<string, boolean>>({})

const firstRow = computed(() => {
  const half = Math.ceil(props.items.length / 2)
  return props.items.slice(0, half)
})

const secondRow = computed(() => {
  const half = Math.ceil(props.items.length / 2)
  const rest = props.items.slice(half)
  return rest.length > 0 ? rest : firstRow.value
})

function logoUrl(name: string): string {
  return getTechLogoUrl(name)
}
</script>

<template>
  <div class="marquee-wrapper space-y-2.5 overflow-hidden py-1">
    <div class="flex w-max animate-marquee gap-2.5">
      <template v-for="loop in 2" :key="`r1-${loop}`">
        <span
          v-for="item in firstRow"
          :key="`r1-${loop}-${item.name}`"
          class="inline-flex shrink-0 items-center gap-2 rounded-lg border border-dashed border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
        >
          <img
            v-if="logoUrl(item.name) && !failedIcons[item.name]"
            :src="logoUrl(item.name)"
            :alt="`${item.name} logo`"
            class="h-3.5 w-3.5 shrink-0 object-contain"
            loading="lazy"
            @error="failedIcons[item.name] = true"
          />
          <UiIcon v-else name="code-2" icon-class="h-3.5 w-3.5 shrink-0 text-[#0ea5e9]" aria-hidden="true" />
          <span>{{ item.name }}</span>
        </span>
      </template>
    </div>

    <div class="flex w-max animate-marquee-reverse gap-2.5">
      <template v-for="loop in 2" :key="`r2-${loop}`">
        <span
          v-for="item in secondRow"
          :key="`r2-${loop}-${item.name}`"
          class="inline-flex shrink-0 items-center gap-2 rounded-lg border border-dashed border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
        >
          <img
            v-if="logoUrl(item.name) && !failedIcons[item.name]"
            :src="logoUrl(item.name)"
            :alt="`${item.name} logo`"
            class="h-3.5 w-3.5 shrink-0 object-contain"
            loading="lazy"
            @error="failedIcons[item.name] = true"
          />
          <UiIcon v-else name="code-2" icon-class="h-3.5 w-3.5 shrink-0 text-[#0ea5e9]" aria-hidden="true" />
          <span>{{ item.name }}</span>
        </span>
      </template>
    </div>
  </div>
</template>
