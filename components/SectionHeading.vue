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
  <div :id="id" class="mb-5 flex items-center justify-between gap-4">
    <h2 class="font-mono text-xs font-medium uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
      {{ title }}
    </h2>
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
