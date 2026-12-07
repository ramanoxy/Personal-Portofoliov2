<script setup lang="ts">
import { getPortfolioContent } from '~/utils/content'

const { profile } = getPortfolioContent()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader :monogram="profile.monogram" />
    <main class="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-6 sm:py-14">
      <slot />
    </main>
    <AppFooter :profile="profile" />
  </div>
</template>
