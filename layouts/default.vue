<script setup lang="ts">
import { ScrollProgressProvider, ScrollProgress } from '@animate-ui/vue/primitives/scroll-progress'
import { getPortfolioContent } from '~/utils/content'

const { profile } = getPortfolioContent()
</script>

<template>
  <ScrollProgressProvider
    :global="true"
    :transition="{ stiffness: 220, damping: 32, restDelta: 0.001 }"
  >
    <div class="min-h-screen flex flex-col overflow-x-clip">
      <div class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-neutral-200/40 dark:bg-neutral-800/40">
        <ScrollProgress
          mode="scaleX"
          class="h-full w-full origin-left bg-gradient-to-r from-[#0ea5e9] via-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(14,165,233,0.45)]"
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
