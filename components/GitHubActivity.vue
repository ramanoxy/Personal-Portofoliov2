<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  extractGithubUsername,
  buildContributionWeeks,
  generateFallbackContributions,
  type ContributionDay
} from '~/utils/github'

const props = defineProps<{
  githubUrl: string
  year?: number
}>()

const targetYear = computed(() => props.year ?? new Date().getFullYear())
const contributions = ref<ContributionDay[]>(generateFallbackContributions(targetYear.value))
const totalOverride = ref<number | null>(null)
const hoveredDay = ref<ContributionDay | null>(null)

const username = computed(() => extractGithubUsername(props.githubUrl))
const grid = computed(() => buildContributionWeeks(contributions.value))

const displayTotal = computed(() => {
  const count = totalOverride.value ?? grid.value.total
  return count.toLocaleString('en-US')
})

const levelClasses: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-neutral-100 dark:bg-neutral-900',
  1: 'bg-emerald-200 dark:bg-emerald-950',
  2: 'bg-emerald-400 dark:bg-emerald-700',
  3: 'bg-emerald-500 dark:bg-emerald-500',
  4: 'bg-emerald-700 dark:bg-emerald-400'
}

onMounted(async () => {
  if (!username.value) return

  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username.value}?y=${targetYear.value}`)
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data?.contributions) && data.contributions.length > 0) {
        contributions.value = data.contributions
        const yearKey = String(targetYear.value)
        if (typeof data?.total?.[yearKey] === 'number') {
          totalOverride.value = data.total[yearKey]
        }
      }
    }
  } catch {
    // Keep graceful fallback grid if offline or API rate-limited
  }
})
</script>

<template>
  <div class="rounded-xl border border-dashed border-neutral-300 bg-white p-3.5 sm:p-4 dark:border-neutral-800 dark:bg-[#0a0a0a]">
    <div class="overflow-x-auto pb-1">
      <div class="inline-block min-w-full">
        <!-- Month labels (Jan - Dec) -->
        <div class="mb-1.5 flex text-neutral-400 dark:text-neutral-500">
          <div class="relative h-3.5 w-full">
            <span
              v-for="m in grid.monthLabels"
              :key="`${m.label}-${m.weekIndex}`"
              class="absolute top-0 font-mono text-[10px]"
              :style="{ left: `${(m.weekIndex / Math.max(1, grid.weeks.length)) * 100}%` }"
            >
              {{ m.label }}
            </span>
          </div>
        </div>

        <!-- Jan - Dec contribution square grid -->
        <div class="flex gap-[2px] sm:gap-[2.5px]">
          <div
            v-for="(week, wIdx) in grid.weeks"
            :key="wIdx"
            class="flex flex-col gap-[2px] sm:gap-[2.5px]"
          >
            <button
              v-for="(day, dIdx) in week"
              :key="day.date"
              type="button"
              data-testid="gh-cell"
              :title="`${day.count} contributions on ${day.date}`"
              :aria-label="`${day.count} contributions on ${day.date}`"
              class="gh-cell h-[9px] w-[9px] rounded-[2px] transition-transform duration-150 hover:scale-125 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0ea5e9] sm:h-[10px] sm:w-[10px] motion-reduce:animate-none motion-reduce:hover:scale-100"
              :class="levelClasses[day.level]"
              :style="{ animationDelay: `${Math.min(wIdx * 8 + dIdx * 6, 420)}ms` }"
              @mouseenter="hoveredDay = day"
              @focus="hoveredDay = day"
              @mouseleave="hoveredDay = null"
              @blur="hoveredDay = null"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Compact footer summary + legend -->
    <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
      <p class="font-mono text-[11px]">
        <template v-if="hoveredDay">
          <span class="font-medium text-neutral-900 dark:text-neutral-100">{{ hoveredDay.count }} contributions</span>
          on {{ hoveredDay.date }}
        </template>
        <template v-else>
          {{ displayTotal }} contributions in {{ targetYear }}
        </template>
      </p>

      <div class="flex items-center gap-1 font-mono text-[10px] text-neutral-400">
        <span>Less</span>
        <span
          v-for="lvl in ([0, 1, 2, 3, 4] as const)"
          :key="lvl"
          class="h-2.5 w-2.5 rounded-[2px]"
          :class="levelClasses[lvl]"
          aria-hidden="true"
        />
        <span>More</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes cell-pop {
  0% {
    opacity: 0;
    transform: scale(0.5);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.gh-cell {
  animation: cell-pop 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
</style>
