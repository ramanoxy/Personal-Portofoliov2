<script setup lang="ts">
import { computed } from 'vue'
import { ChevronDown, MapPin } from 'lucide-vue-next'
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
    class="relative space-y-3"
  >
    <div
      class="pointer-events-none absolute bottom-5 left-[19px] top-5 w-px bg-neutral-200 dark:bg-neutral-800"
      aria-hidden="true"
    />

    <AccordionItem
      v-for="(exp, idx) in items"
      :key="`${exp.company}-${exp.period}-${idx}`"
      :value="`exp-${idx}`"
      class="group relative rounded-xl border border-dashed border-neutral-300 bg-white transition-colors hover:border-neutral-400 data-[state=open]:border-neutral-900 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:hover:border-neutral-700 dark:data-[state=open]:border-neutral-500"
    >
      <AccordionHeader class="flex">
        <AccordionTrigger
          data-testid="experience-trigger"
          class="flex w-full items-start justify-between gap-3 p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] focus-visible:ring-inset rounded-xl"
        >
          <div class="flex items-start gap-3.5 min-w-0">
            <span
              class="mt-1.5 relative z-10 flex h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white bg-neutral-300 transition-colors group-data-[state=open]:bg-[#0ea5e9] dark:border-[#0a0a0a] dark:bg-neutral-700 dark:group-data-[state=open]:bg-[#0ea5e9]"
              aria-hidden="true"
            />
            <div class="min-w-0">
              <h3 class="text-sm font-semibold leading-snug text-neutral-900 dark:text-neutral-100">
                {{ exp.role }}
              </h3>
              <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                <span class="font-medium text-neutral-700 dark:text-neutral-300">{{ exp.company }}</span>
                <template v-if="exp.location">
                  <span aria-hidden="true" class="text-neutral-300 dark:text-neutral-700">•</span>
                  <span class="inline-flex items-center gap-1">
                    <MapPin class="h-3 w-3 shrink-0 opacity-70" />
                    {{ exp.location }}
                  </span>
                </template>
              </div>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-2 pt-0.5">
            <span
              v-if="exp.period"
              class="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
            >
              {{ exp.period }}
            </span>
            <ChevronDown
              class="h-4 w-4 text-neutral-400 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-neutral-900 dark:group-data-[state=open]:text-neutral-100"
            />
          </div>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionContent>
        <div
          v-if="exp.description"
          class="border-t border-dashed border-neutral-200/80 px-4 pb-4 pt-3 pl-10 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800/80 dark:text-neutral-400"
        >
          {{ exp.description }}
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
