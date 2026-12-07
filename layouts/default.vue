<script setup lang="ts">
import { ScrollProgressProvider, ScrollProgress } from '@animate-ui/vue/primitives/scroll-progress'
import { getPortfolioContent } from '~/utils/content'

const { profile } = getPortfolioContent()
</script>

<template>
  <ScrollProgressProvider :global="true">
    <div class="min-h-screen flex flex-col overflow-x-clip">
      <ScrollProgress
        mode="scaleX"
        class="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#0ea5e9]"
      />
      <AppHeader :monogram="profile.monogram" />
      <main class="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-14">
        <slot />
      </main>
      <AppFooter :profile="profile" />
    </div>
  </ScrollProgressProvider>
</template>
