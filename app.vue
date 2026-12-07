<script setup lang="ts">
import { AnimateUIProvider } from '@animate-ui/vue/provider'
</script>

<template>
  <AnimateUIProvider :tempo="0.95">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </AnimateUIProvider>
</template>
