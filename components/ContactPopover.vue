<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Mail, Calendar, Linkedin, MessageSquare, X, ArrowUpRight } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    email?: string
    linkedinUrl?: string
    scheduleUrl?: string
    ctaLabel?: string
  }>(),
  {
    email: '',
    linkedinUrl: '',
    scheduleUrl: '',
    ctaLabel: "Let's Talk"
  }
)

const isOpen = ref(false)

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    isOpen.value = false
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
  <div class="fixed bottom-5 right-5 z-40">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-2 opacity-0"
    >
      <div
        v-if="isOpen"
        data-testid="contact-dialog"
        role="dialog"
        aria-label="Contact options"
        class="mb-3 w-72 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg dark:border-neutral-800 dark:bg-[#111111]"
      >
        <div class="mb-3 flex items-center justify-between">
          <span class="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Get in touch
          </span>
          <button
            type="button"
            aria-label="Close contact dialog"
            class="text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
            @click="isOpen = false"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="space-y-2">
          <a
            v-if="scheduleUrl"
            :href="scheduleUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-between rounded-lg border border-dashed border-neutral-200 p-2.5 text-xs transition-colors hover:border-[#0ea5e9] dark:border-neutral-800"
          >
            <span class="flex items-center gap-2 font-medium text-neutral-800 dark:text-neutral-200">
              <Calendar class="h-3.5 w-3.5 text-[#0ea5e9]" />
              Schedule a Call
            </span>
            <ArrowUpRight class="h-3.5 w-3.5 text-neutral-400" />
          </a>

          <a
            v-if="email"
            :href="`mailto:${email}`"
            class="flex items-center justify-between rounded-lg border border-dashed border-neutral-200 p-2.5 text-xs transition-colors hover:border-[#0ea5e9] dark:border-neutral-800"
          >
            <span class="flex items-center gap-2 truncate font-medium text-neutral-800 dark:text-neutral-200">
              <Mail class="h-3.5 w-3.5 shrink-0 text-[#0ea5e9]" />
              <span class="truncate">{{ email }}</span>
            </span>
            <ArrowUpRight class="h-3.5 w-3.5 shrink-0 text-neutral-400" />
          </a>

          <a
            v-if="linkedinUrl"
            :href="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-between rounded-lg border border-dashed border-neutral-200 p-2.5 text-xs transition-colors hover:border-[#0ea5e9] dark:border-neutral-800"
          >
            <span class="flex items-center gap-2 font-medium text-neutral-800 dark:text-neutral-200">
              <Linkedin class="h-3.5 w-3.5 text-[#0ea5e9]" />
              Connect on LinkedIn
            </span>
            <ArrowUpRight class="h-3.5 w-3.5 text-neutral-400" />
          </a>
        </div>
      </div>
    </Transition>

    <button
      type="button"
      data-testid="contact-trigger"
      class="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-white dark:text-neutral-900"
      @click="isOpen = !isOpen"
    >
      <MessageSquare class="h-3.5 w-3.5 text-[#0ea5e9]" />
      <span>{{ ctaLabel }}</span>
    </button>
  </div>
</template>
