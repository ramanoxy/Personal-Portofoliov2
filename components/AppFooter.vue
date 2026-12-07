<script setup lang="ts">
import { ArrowUp, Mail, Calendar, Github, Linkedin } from 'lucide-vue-next'
import type { ProfileData } from '~/utils/content'

defineProps<{
  profile: ProfileData
}>()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="mt-16 border-t border-neutral-200 py-12 dark:border-neutral-800">
    <div class="mx-auto max-w-3xl px-5 sm:px-6">
      <div class="mb-8">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
          Let's Work Together
        </p>
        <p class="mt-2 max-w-lg text-sm text-neutral-600 dark:text-neutral-400">
          Open to fullstack engineering roles, freelance builds, and technical collaborations.
        </p>

        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <a
            v-if="profile.socialLinks.email"
            :href="`mailto:${profile.socialLinks.email}`"
            class="flex items-center justify-between rounded-lg border border-dashed border-neutral-300 p-3.5 transition-colors hover:border-[#0ea5e9] dark:border-neutral-700"
          >
            <div>
              <span class="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">Email</span>
              <span class="mt-0.5 block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {{ profile.socialLinks.email }}
              </span>
            </div>
            <Mail class="h-4 w-4 text-[#0ea5e9]" />
          </a>

          <a
            v-if="profile.socialLinks.scheduleUrl"
            :href="profile.socialLinks.scheduleUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-between rounded-lg border border-dashed border-neutral-300 p-3.5 transition-colors hover:border-[#0ea5e9] dark:border-neutral-700"
          >
            <div>
              <span class="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">Let's Talk</span>
              <span class="mt-0.5 block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                Schedule a Call
              </span>
            </div>
            <Calendar class="h-4 w-4 text-[#0ea5e9]" />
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

    <ContactPopover
      :email="profile.socialLinks.email"
      :linkedin-url="profile.socialLinks.linkedin"
      :schedule-url="profile.socialLinks.scheduleUrl"
      :cta-label="`Work with ${profile.name.split(' ')[0]}`"
    />
  </footer>
</template>
