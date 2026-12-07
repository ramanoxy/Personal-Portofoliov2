<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import UiIcon from '~/components/UiIcon.vue'

const props = defineProps<{
  isOpen: boolean
  imageSrc: string
  title: string
  subtitle?: string
  credentialUrl?: string
}>()

const emit = defineEmits<{
  close: []
}>()

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        data-testid="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        @click.self="emit('close')"
      >
        <div
          class="relative w-full max-w-2xl overflow-hidden rounded-xl border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-[#111111]"
        >
          <div class="mb-3 flex items-start justify-between gap-4">
            <div>
              <h3 class="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                {{ title }}
              </h3>
              <p v-if="subtitle" class="text-xs text-neutral-500 dark:text-neutral-400">
                {{ subtitle }}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close lightbox"
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
              @click="emit('close')"
            >
              <UiIcon name="x" icon-class="h-4 w-4" />
            </button>
          </div>

          <div class="overflow-hidden rounded-lg border border-dashed border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
            <img :src="imageSrc" :alt="title" class="max-h-[65vh] w-full object-contain" />
          </div>

          <div v-if="credentialUrl" class="mt-3 flex justify-end">
            <a
              :href="credentialUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-300"
            >
              <span>View credential</span>
              <UiIcon name="external-link" icon-class="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
