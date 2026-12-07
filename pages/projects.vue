<script setup lang="ts">
import { ref, computed } from 'vue'
import UiIcon from '~/components/UiIcon.vue'
import ProjectCard from '~/components/ProjectCard.vue'
import { getPortfolioContent, filterProjects, paginateItems } from '~/utils/content'

const { projects } = getPortfolioContent()

const selectedCategory = ref('All')
const currentPage = ref(1)
const pageSize = 6

const categories = computed(() => {
  const unique = Array.from(new Set(projects.map((p) => p.category)))
  return ['All', ...unique]
})

const filteredProjects = computed(() => filterProjects(projects, selectedCategory.value))
const paginated = computed(() => paginateItems(filteredProjects.value, currentPage.value, pageSize))

function selectCategory(category: string) {
  selectedCategory.value = category
  currentPage.value = 1
}
</script>

<template>
  <div class="space-y-8">
    <div>
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-[#0ea5e9] dark:text-neutral-400"
      >
        <UiIcon name="arrow-left" icon-class="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </NuxtLink>

      <h1 class="mt-4 text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
        Projects
      </h1>
      <p class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Selected fullstack builds, frontend systems, and backend tools.
      </p>
    </div>

    <div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        :data-testid="`filter-${cat}`"
        :aria-pressed="selectedCategory === cat ? 'true' : 'false'"
        class="rounded-full border px-3 py-1 font-mono text-xs transition-colors"
        :class="
          selectedCategory === cat
            ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
            : 'border-neutral-200 text-neutral-600 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-400'
        "
        @click="selectCategory(cat)"
      >
        {{ cat }}
      </button>
    </div>

    <div v-if="paginated.items.length" class="grid gap-4 sm:grid-cols-2">
      <ProjectCard
        v-for="project in paginated.items"
        :key="project.slug"
        :project="project"
      />
    </div>
    <p v-else class="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500 dark:border-neutral-800">
      No projects found in this category.
    </p>

    <div
      v-if="paginated.totalPages > 1"
      class="flex items-center justify-center gap-2 pt-2"
      aria-label="Projects pagination"
    >
      <button
        v-for="page in paginated.totalPages"
        :key="page"
        type="button"
        :data-testid="`page-${page}`"
        :aria-current="paginated.currentPage === page ? 'page' : undefined"
        class="inline-flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs transition-colors"
        :class="
          paginated.currentPage === page
            ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
            : 'border-neutral-200 text-neutral-600 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-400'
        "
        @click="currentPage = page"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>
