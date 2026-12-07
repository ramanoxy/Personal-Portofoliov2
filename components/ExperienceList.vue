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
    class="relative divide-y divide-neutral-200/70 dark:divide-neutral-800/70"
  >
    <AccordionItem
      v-for="(exp, idx) in items"
      :key="`${exp.company}-${exp.period}-${idx}`"
      :value="`exp-${idx}`"
      class="group relative py-3.5 first:pt-0 last:pb-0"
    >
      <AccordionHeader class="flex">
        <AccordionTrigger
          data-testid="experience-trigger"
          class="flex w-full items-start justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] rounded-md"
        >
          <div class="flex min-w-0 items-start gap-3">
            <span
              class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-neutral-300 transition-colors group-hover:bg-neutral-500 group-data-[state=open]:bg-[#0ea5e9] dark:bg-neutral-700 dark:group-data-[state=open]:bg-[#0ea5e9]"
              aria-hidden="true"
            />
            <div class="min-w-0">
              <h3 class="text-sm font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-[#0ea5e9] dark:text-neutral-100">
                {{ exp.role }}
              </h3>
              <div class="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                <span class="font-medium text-neutral-700 dark:text-neutral-300">{{ exp.company }}</span>
                <template v-if="exp.location">
                  <span aria-hidden="true" class="text-neutral-300 dark:text-neutral-700">·</span>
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
              class="font-mono text-[11px] text-neutral-500 dark:text-neutral-400"
            >
              {{ exp.period }}
            </span>
            <ChevronDown
              class="h-3.5 w-3.5 text-neutral-400 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-neutral-900 dark:group-data-[state=open]:text-neutral-100"
            />
          </div>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionContent>
        <div
          v-if="exp.description"
          class="pl-5 pt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400"
        >
          {{ exp.description }}
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
