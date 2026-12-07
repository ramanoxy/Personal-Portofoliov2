<script setup lang="ts">
import { Tilt, TiltContent } from '@animate-ui/vue/primitives/effects/tilt'
import UiIcon from '~/components/UiIcon.vue'
import type { ProjectItem } from '~/utils/content'

defineProps<{
  project: ProjectItem
}>()
</script>

<template>
  <Tilt :max-tilt="6" :perspective="900">
    <TiltContent>
      <article
        class="group flex h-full flex-col justify-between rounded-xl border border-dashed border-neutral-300 bg-white p-4 transition-colors hover:border-neutral-900 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:hover:border-neutral-500"
      >
        <div>
          <div class="mb-3 overflow-hidden rounded-lg border border-neutral-200/80 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
            <img
              :src="project.thumbnail"
              :alt="project.title"
              class="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>

          <div class="mb-1.5 flex items-center justify-between gap-2">
            <span class="font-mono text-[10px] uppercase tracking-wider text-[#0ea5e9]">
              {{ project.category }}
            </span>
          </div>

          <h3 class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {{ project.title }}
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            {{ project.summary }}
          </p>
        </div>

        <div class="mt-4 space-y-3">
          <div v-if="project.techStack.length" class="flex flex-wrap gap-1.5">
            <span
              v-for="tech in project.techStack"
              :key="tech"
              class="rounded border border-neutral-200 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
            >
              {{ tech }}
            </span>
          </div>

          <div v-if="project.liveUrl || project.repoUrl" class="flex items-center gap-3 pt-1 text-xs">
            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-medium text-neutral-900 transition-colors hover:text-[#0ea5e9] dark:text-neutral-100 dark:hover:text-[#0ea5e9]"
            >
              <span>Live</span>
              <UiIcon name="arrow-up-right" icon-class="h-3.5 w-3.5" />
            </a>
            <a
              v-if="project.repoUrl"
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <UiIcon name="github" icon-class="h-3.5 w-3.5" />
              <span>Repo</span>
            </a>
          </div>
        </div>
      </article>
    </TiltContent>
  </Tilt>
</template>
