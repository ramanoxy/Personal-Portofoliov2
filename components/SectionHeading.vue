<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

defineProps<{
  id?: string
  title: string
  actionLabel?: string
  actionTo?: string
}>()
</script>

<template>
  <div :id="id" class="mb-6 flex items-center justify-between gap-4">
    <div class="flex items-center gap-2.5">
      <span class="h-4 w-1 rounded-full bg-[#0ea5e9]" aria-hidden="true" />
      <h2 class="text-lg font-bold tracking-tight text-neutral-900 sm:text-xl dark:text-neutral-50">
        {{ title }}
      </h2>
    </div>
    <NuxtLink
      v-if="actionLabel && actionTo"
      :to="actionTo"
      class="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 transition-colors hover:text-[#0ea5e9] dark:text-neutral-400 dark:hover:text-[#0ea5e9]"
    >
      <span>{{ actionLabel }}</span>
      <ArrowRight class="h-3.5 w-3.5" />
    </NuxtLink>
  </div>
</template>
