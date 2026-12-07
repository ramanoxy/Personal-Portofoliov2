<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

defineProps<{
  stylizedSrc: string
  photoSrc: string
  alt: string
  availabilityText?: string
  isAvailable?: boolean
}>()

const isRevealed = ref(false)
const isHovered = ref(false)
const isPixelating = ref(false)
const pixelKey = ref(0)

const PIXEL_COUNT = 36
const pixelDelays = Array.from({ length: PIXEL_COUNT }, (_, idx) => ((idx * 7 + (idx % 5) * 3) % 12) * 16)

let pixelTimer: ReturnType<typeof setTimeout> | null = null

function toggleReveal() {
  isRevealed.value = !isRevealed.value
  pixelKey.value += 1
  isPixelating.value = true

  if (pixelTimer) clearTimeout(pixelTimer)
  pixelTimer = setTimeout(() => {
    isPixelating.value = false
  }, 460)
}

onUnmounted(() => {
  if (pixelTimer) clearTimeout(pixelTimer)
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <button
      type="button"
      data-testid="avatar-reveal-btn"
      :aria-pressed="isRevealed ? 'true' : 'false'"
      :aria-label="isRevealed ? `Hide real photo of ${alt}` : `Reveal real photo of ${alt}`"
      class="group relative h-28 w-28 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 transition-transform duration-300 ease-out hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] motion-reduce:transition-none motion-reduce:hover:scale-100 sm:h-32 sm:w-32 dark:border-neutral-800 dark:bg-neutral-900"
      @click="toggleReveal"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <img
        :src="stylizedSrc"
        :alt="alt"
        class="h-full w-full object-cover transition-all duration-300 ease-out motion-reduce:transition-none"
        :class="(isRevealed || isHovered) ? 'scale-105 opacity-0' : 'scale-100 opacity-100'"
      />
      <img
        :src="photoSrc"
        :alt="`${alt} portrait`"
        class="absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-out motion-reduce:transition-none"
        :class="(isRevealed || isHovered) ? 'scale-100 opacity-100' : 'scale-95 opacity-0'"
      />

      <!-- Staggered pixel dissolve overlay on click -->
      <span
        v-if="isPixelating"
        :key="pixelKey"
        data-testid="pixel-transition-grid"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 grid grid-cols-6 grid-rows-6 motion-reduce:hidden"
      >
        <span
          v-for="(delay, idx) in pixelDelays"
          :key="idx"
          class="pixel-tile h-full w-full bg-neutral-900 dark:bg-white"
          :style="{ animationDelay: `${delay}ms` }"
        />
      </span>

      <span
        class="pointer-events-none absolute inset-x-2 bottom-2 rounded-full bg-black/70 px-1.5 py-0.5 text-center font-mono text-[9px] font-medium tracking-wide text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
      >
        {{ isRevealed ? 'Revealed' : 'Tap to reveal' }}
      </span>
    </button>

    <div
      v-if="availabilityText"
      class="inline-flex items-center gap-2 rounded-full border border-dashed border-neutral-300 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-300"
    >
      <span class="relative flex h-2 w-2" aria-hidden="true">
        <span
          v-if="isAvailable"
          class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0ea5e9] opacity-75 motion-reduce:animate-none"
        />
        <span
          class="relative inline-flex h-2 w-2 rounded-full"
          :class="isAvailable ? 'bg-[#0ea5e9]' : 'bg-neutral-400'"
        />
      </span>
      <span class="font-mono text-[11px]">{{ availabilityText }}</span>
    </div>
  </div>
</template>

<style scoped>
@keyframes pixel-flash {
  0% {
    opacity: 0;
    transform: scale(0.7);
  }
  35% {
    opacity: 0.85;
    transform: scale(1.02);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}

.pixel-tile {
  opacity: 0;
  animation: pixel-flash 260ms steps(3, end) forwards;
}
</style>
