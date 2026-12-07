<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import UiIcon from '~/components/UiIcon.vue'

const colorMode = useColorMode()
const mounted = ref(false)

onMounted(() => {
  mounted.value = true
})

const isDark = computed(() => colorMode.value === 'dark')

const CHOP_KEYFRAMES = [
  'polygon(-20% 0%, 0% 0%, -20% 100%, -20% 100%)',
  'polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)'
]

async function toggleTheme() {
  const nextTheme = isDark.value ? 'light' : 'dark'
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const doc = document as Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => { ready: Promise<void> }
  }

  if (prefersReduced || typeof doc.startViewTransition !== 'function') {
    colorMode.preference = nextTheme
    return
  }

  try {
    const transition = doc.startViewTransition(async () => {
      colorMode.preference = nextTheme
      document.documentElement.classList.toggle('dark', nextTheme === 'dark')
      await nextTick()
    })

    await transition.ready

    document.documentElement.animate(
      { clipPath: CHOP_KEYFRAMES },
      {
        duration: 550,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: '::view-transition-new(root)'
      }
    )
  } catch {
    colorMode.preference = nextTheme
  }
}
</script>

<template>
  <button
    type="button"
    data-testid="theme-toggle-btn"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
    @click="toggleTheme"
  >
    <template v-if="mounted">
      <UiIcon v-if="isDark" name="sun" icon-class="h-4 w-4" />
      <UiIcon v-else name="moon" icon-class="h-4 w-4" />
    </template>
    <span v-else class="h-4 w-4" />
  </button>
</template>
