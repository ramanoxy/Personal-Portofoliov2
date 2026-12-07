<script setup lang="ts">
import UiIcon from '~/components/UiIcon.vue'

defineProps<{
  id?: string
  title: string
  actionLabel?: string
  actionTo?: string
}>()
</script>

<template>
  <div :id="id" class="mb-6 flex items-center justify-between gap-4">
    <h2 class="font-mono text-sm font-bold uppercase tracking-[0.14em] text-neutral-900 sm:text-base dark:text-neutral-100">
      {{ title }}
    </h2>
    <NuxtLink
      v-if="actionLabel && actionTo"
      :to="actionTo"
      class="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 transition-colors hover:text-[#0ea5e9] dark:text-neutral-400 dark:hover:text-[#0ea5e9]"
    >
      <span>{{ actionLabel }}</span>
      <UiIcon name="arrow-right" icon-class="h-3.5 w-3.5" />
    </NuxtLink>
  </div>
</template>
