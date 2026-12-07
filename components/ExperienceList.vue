<script setup lang="ts">
import { computed } from 'vue'
import UiIcon from '~/components/UiIcon.vue'
import {
  AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent
} from '@animate-ui/vue/primitives/reka-ui/accordion'
import type { ExperienceItem } from '~/utils/content'

const props = defineProps<{
  items: ExperienceItem[]
}>()

const defaultValue = computed(() => (props.items.length > 0 ? 'exp-0' : undefined))
</script>

<template>
  <AccordionRoot
    v-if="items.length"
    type="single"
    collapsible
    :default-value="defaultValue"
    class="space-y-6"
  >
    <AccordionItem
      v-for="(exp, idx) in items"
      :key="`${exp.company}-${exp.period}-${idx}`"
      :value="`exp-${idx}`"
      class="group"
    >
      <AccordionHeader class="flex">
        <AccordionTrigger
          data-testid="experience-trigger"
          class="flex w-full flex-col gap-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] rounded-md sm:flex-row sm:items-start sm:gap-8"
        >
          <span
            class="shrink-0 pt-0.5 text-xs text-neutral-400 sm:w-36 dark:text-neutral-500"
          >
            {{ exp.period }}
          </span>

          <div class="flex min-w-0 flex-1 items-start justify-between gap-3">
            <div class="min-w-0 space-y-0.5">
              <h3 class="text-sm font-semibold text-neutral-900 transition-colors group-hover:text-[#0ea5e9] sm:text-base dark:text-neutral-100">
                {{ exp.role }}
              </h3>
              <p class="text-xs font-medium text-neutral-700 sm:text-sm dark:text-neutral-300">
                {{ exp.company }}
              </p>
              <p v-if="exp.location" class="text-xs text-neutral-500 dark:text-neutral-400">
                {{ exp.location }}
              </p>
            </div>

            <UiIcon
              v-if="exp.description"
              name="chevron-down"
              icon-class="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-neutral-900 dark:group-data-[state=open]:text-neutral-100"
            />
          </div>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionContent>
        <div
          v-if="exp.description"
          class="pt-2 text-xs leading-relaxed text-neutral-600 sm:pl-44 dark:text-neutral-400"
        >
          {{ exp.description }}
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
