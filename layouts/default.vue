<script setup lang="ts">
import { ScrollProgressProvider, ScrollProgress } from '@animate-ui/vue/primitives/scroll-progress'
import { getPortfolioContent } from '~/utils/content'

const { profile } = getPortfolioContent()
</script>

<template>
  <ScrollProgressProvider
    :global="true"
    :transition="{ stiffness: 280, damping: 36, restDelta: 0.001 }"
  >
    <div class="min-h-screen flex flex-col overflow-x-clip">
      <div class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-neutral-200/60 dark:bg-neutral-800/60">
        <ScrollProgress
          mode="scaleX"
          class="h-full w-full origin-left bg-neutral-900 dark:bg-white"
        />
      </div>
      <AppHeader :monogram="profile.monogram" />
      <main class="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-14">
        <slot />
      </main>
      <AppFooter :profile="profile" />
    </div>
  </ScrollProgressProvider>
</template>
