<script setup lang="ts">
defineProps<{
  monogram: string
}>()
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md dark:border-neutral-800/80 dark:bg-[#0a0a0a]/85"
  >
    <div class="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-6">
      <NuxtLink
        to="/"
        class="shrink-0 font-mono text-xs font-semibold tracking-wider text-neutral-900 transition-colors hover:text-[#0ea5e9] sm:text-sm dark:text-neutral-100 dark:hover:text-[#0ea5e9]"
      >
        {{ monogram }}
      </NuxtLink>

      <nav class="flex items-center gap-2.5 sm:gap-5" aria-label="Primary navigation">
        <NuxtLink
          to="/projects"
          class="text-xs text-neutral-600 transition-colors hover:text-neutral-900 sm:text-sm dark:text-neutral-400 dark:hover:text-neutral-100"
          active-class="font-medium text-neutral-900 dark:text-neutral-100"
        >
          Projects
        </NuxtLink>
        <NuxtLink
          to="/certifications"
          class="text-xs text-neutral-600 transition-colors hover:text-neutral-900 sm:text-sm dark:text-neutral-400 dark:hover:text-neutral-100"
          active-class="font-medium text-neutral-900 dark:text-neutral-100"
        >
          Certifications
        </NuxtLink>
        <NuxtLink
          to="/#experience"
          class="text-xs text-neutral-600 transition-colors hover:text-neutral-900 sm:text-sm dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          Experience
        </NuxtLink>
        <span class="h-4 w-px bg-neutral-200 dark:bg-neutral-800" aria-hidden="true" />
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>
