<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUp, Mail, MessageCircle, Github, Linkedin, ArrowUpRight } from 'lucide-vue-next'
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
  <footer class="mt-12 border-t border-neutral-200 py-8 sm:mt-16 sm:py-12 dark:border-neutral-800">
    <div class="mx-auto max-w-3xl px-4 sm:px-6">
      <div class="mb-8">
        <p class="font-mono text-sm font-bold uppercase tracking-[0.14em] text-neutral-900 sm:text-base dark:text-neutral-100">
          Let's Work Together
        </p>
        <p class="mt-2 max-w-lg text-sm text-neutral-600 dark:text-neutral-400">
          Open to fullstack engineering roles, freelance builds, and technical collaborations.
        </p>

        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <a
            v-if="profile.socialLinks.email"
            :href="`mailto:${profile.socialLinks.email}`"
            class="group flex items-center justify-between rounded-xl border border-dashed border-neutral-300 p-3.5 transition-colors hover:border-[#0ea5e9] dark:border-neutral-700 dark:hover:border-[#0ea5e9]"
          >
            <div class="min-w-0">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">Email</span>
              <span class="mt-0.5 block truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {{ profile.socialLinks.email }}
              </span>
            </div>
            <div class="flex shrink-0 items-center gap-1.5 pl-3">
              <Mail class="h-4 w-4 text-[#0ea5e9]" />
              <ArrowUpRight class="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0ea5e9]" />
            </div>
          </a>

          <a
            v-if="whatsappHref"
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center justify-between rounded-xl border border-dashed border-neutral-300 p-3.5 transition-colors hover:border-emerald-500 dark:border-neutral-700 dark:hover:border-emerald-500"
          >
            <div class="min-w-0">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">WhatsApp</span>
              <span class="mt-0.5 block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                Chat on WhatsApp
              </span>
            </div>
            <div class="flex shrink-0 items-center gap-1.5 pl-3">
              <MessageCircle class="h-4 w-4 text-emerald-500" />
              <ArrowUpRight class="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
            </div>
          </a>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-6 text-xs text-neutral-500 dark:border-neutral-800/80 dark:text-neutral-400">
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
            <Github class="h-4 w-4" />
          </a>
          <a
            v-if="profile.socialLinks.linkedin"
            :href="profile.socialLinks.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            <Linkedin class="h-4 w-4" />
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-100"
            @click="scrollToTop"
          >
            <span>Back to top</span>
            <ArrowUp class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
