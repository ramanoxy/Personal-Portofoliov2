<script setup lang="ts">
import { computed } from 'vue'
import UiIcon from '~/components/UiIcon.vue'
import { buildWhatsappUrl, type ProfileData } from '~/utils/content'

const props = defineProps<{
  profile: ProfileData
}>()

const whatsappHref = computed(() => buildWhatsappUrl(props.profile.socialLinks.whatsapp))

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="mt-12 border-t border-neutral-200 py-10 sm:mt-16 sm:py-14 dark:border-neutral-800">
    <div class="mx-auto max-w-3xl px-4 sm:px-6">
      <div class="mb-10 grid gap-6 sm:grid-cols-2 sm:items-start sm:gap-8">
        <div>
          <h2 class="text-2xl font-light tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-50">
            Let's work together.
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            I'm available for full-stack web projects, internships, and collaborative software engineering opportunities. Feel free to reach out anytime.
          </p>
        </div>

        <div class="space-y-3">
          <a
            v-if="profile.socialLinks.email"
            :href="`mailto:${profile.socialLinks.email}`"
            class="group flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:hover:border-neutral-600"
          >
            <div class="flex min-w-0 items-center gap-3.5">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                <UiIcon name="mail" icon-class="h-4 w-4" />
              </span>
              <div class="min-w-0">
                <span class="block font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  Email
                </span>
                <span class="mt-0.5 block truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {{ profile.socialLinks.email }}
                </span>
              </div>
            </div>
            <UiIcon name="chevron-right" icon-class="h-4 w-4 text-neutral-400 transition-colors group-hover:text-neutral-900 dark:group-hover:text-neutral-100" />
          </a>

          <a
            v-if="whatsappHref"
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:hover:border-neutral-600"
          >
            <div class="flex min-w-0 items-center gap-3.5">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                <UiIcon name="message-circle" icon-class="h-4 w-4" />
              </span>
              <div class="min-w-0">
                <span class="block font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  WhatsApp
                </span>
                <span class="mt-0.5 block truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  Chat on WhatsApp
                </span>
              </div>
            </div>
            <UiIcon name="chevron-right" icon-class="h-4 w-4 text-neutral-400 transition-colors group-hover:text-neutral-900 dark:group-hover:text-neutral-100" />
          </a>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        <span>© {{ new Date().getFullYear() }} {{ profile.name }}.</span>
        <div class="flex items-center gap-4">
          <a
            v-if="profile.socialLinks.github"
            :href="profile.socialLinks.github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            <UiIcon name="github" icon-class="h-4 w-4" />
          </a>
          <a
            v-if="profile.socialLinks.linkedin"
            :href="profile.socialLinks.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            <UiIcon name="linkedin" icon-class="h-4 w-4" />
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-100"
            @click="scrollToTop"
          >
            <span>Back to top</span>
            <UiIcon name="arrow-up" icon-class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
