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
}>()

const contributions = ref<ContributionDay[]>(generateFallbackContributions())
const totalOverride = ref<number | null>(null)
const hoveredDay = ref<ContributionDay | null>(null)
const isLoaded = ref(false)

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
  if (!username.value) {
    isLoaded.value = true
    return
  }

  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username.value}?y=last`)
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data?.contributions) && data.contributions.length > 0) {
        contributions.value = data.contributions
        if (typeof data?.total?.lastYear === 'number') {
          totalOverride.value = data.total.lastYear
        }
      }
    }
  } catch {
    // Keep graceful fallback grid if offline or API rate-limited
  } finally {
    isLoaded.value = true
  }
})
</script>

<template>
  <div class="rounded-2xl border border-dashed border-neutral-300 bg-white p-5 sm:p-6 dark:border-neutral-800 dark:bg-[#0a0a0a]">
    <div class="overflow-x-auto pb-2">
      <div class="inline-block min-w-full">
        <!-- Month labels -->
        <div class="mb-2 flex text-[11px] text-neutral-400 dark:text-neutral-500">
          <div class="relative h-4 w-full">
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

        <!-- 52-week contribution dot grid -->
        <div class="flex gap-[3px]">
          <div
            v-for="(week, wIdx) in grid.weeks"
            :key="wIdx"
            class="flex flex-col gap-[3px]"
          >
            <button
              v-for="(day, dIdx) in week"
              :key="day.date"
              type="button"
              data-testid="gh-cell"
              :title="`${day.count} contributions on ${day.date}`"
              :aria-label="`${day.count} contributions on ${day.date}`"
              class="gh-dot h-[10px] w-[10px] rounded-full transition-transform duration-150 hover:scale-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0ea5e9] motion-reduce:animate-none motion-reduce:hover:scale-100"
              :class="levelClasses[day.level]"
              :style="{ animationDelay: `${Math.min(wIdx * 10 + dIdx * 8, 520)}ms` }"
              @mouseenter="hoveredDay = day"
              @focus="hoveredDay = day"
              @mouseleave="hoveredDay = null"
              @blur="hoveredDay = null"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Footer summary + legend -->
    <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
      <p class="font-mono text-[11px]">
        <template v-if="hoveredDay">
          <span class="font-medium text-neutral-900 dark:text-neutral-100">{{ hoveredDay.count }} contributions</span>
          on {{ hoveredDay.date }}
        </template>
        <template v-else>
          {{ displayTotal }} contributions in the last year
        </template>
      </p>

      <div class="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400">
        <span>Less</span>
        <span
          v-for="lvl in ([0, 1, 2, 3, 4] as const)"
          :key="lvl"
          class="h-2.5 w-2.5 rounded-full"
          :class="levelClasses[lvl]"
          aria-hidden="true"
        />
        <span>More</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes dot-pop {
  0% {
    opacity: 0;
    transform: scale(0.4);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.gh-dot {
  animation: dot-pop 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
</style>
