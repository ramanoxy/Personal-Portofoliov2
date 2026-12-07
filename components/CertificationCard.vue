<script setup lang="ts">
import UiIcon from '~/components/UiIcon.vue'
import type { CertificationItem } from '~/utils/content'

defineProps<{
  certification: CertificationItem
}>()

const emit = defineEmits<{
  open: [certification: CertificationItem]
}>()
</script>

<template>
  <article
    class="flex flex-col justify-between rounded-xl border border-dashed border-neutral-300 p-4 transition-colors hover:border-neutral-900 dark:border-neutral-800 dark:hover:border-neutral-500"
  >
    <div>
      <button
        type="button"
        class="group relative mb-3 block w-full overflow-hidden rounded-lg border border-neutral-200/80 bg-neutral-50 text-left dark:border-neutral-800 dark:bg-neutral-900"
        :aria-label="`Preview ${certification.title} certificate`"
        @click="emit('open', certification)"
      >
        <img
          :src="certification.image"
          :alt="certification.title"
          class="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
        <span
          class="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100"
        >
          <UiIcon name="maximize-2" icon-class="h-3 w-3" />
          Zoom
        </span>
      </button>

      <h3 class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        {{ certification.title }}
      </h3>
      <p class="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
        {{ certification.issuer }}<span v-if="certification.date"> · {{ certification.date }}</span>
      </p>
    </div>

    <div v-if="certification.credentialUrl" class="mt-3 pt-1">
      <a
        :href="certification.credentialUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 transition-colors hover:text-[#0ea5e9] dark:text-neutral-300 dark:hover:text-[#0ea5e9]"
      >
        <span>View credential</span>
        <UiIcon name="external-link" icon-class="h-3 w-3" />
      </a>
    </div>
  </article>
</template>
