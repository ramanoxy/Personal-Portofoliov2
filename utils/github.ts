export interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface MonthLabel {
  label: string
  weekIndex: number
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function extractGithubUsername(githubUrl: string): string {
  const trimmed = githubUrl.trim()
  if (!trimmed) return ''
  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      const url = new URL(trimmed)
      const parts = url.pathname.split('/').filter(Boolean)
      return parts[0] ?? ''
    }
  } catch {
    // Fallback to raw string parsing
  }
  return trimmed.replace(/^@/, '').replace(/\/+$/, '')
}

export function buildContributionWeeks(days: ContributionDay[]): {
  weeks: ContributionDay[][]
  monthLabels: MonthLabel[]
  total: number
} {
  const weeks: ContributionDay[][] = []
  const monthLabels: MonthLabel[] = []
  let total = 0
  let lastMonth = -1

  for (let i = 0; i < days.length; i += 7) {
    const slice = days.slice(i, i + 7)
    const weekIndex = weeks.length
    weeks.push(slice)

    for (const day of slice) {
      total += day.count
    }

    const firstDay = slice[0]
    if (firstDay?.date) {
      const parsed = new Date(`${firstDay.date}T00:00:00Z`)
      const month = parsed.getUTCMonth()
      if (!Number.isNaN(month) && month !== lastMonth) {
        monthLabels.push({ label: MONTH_NAMES[month], weekIndex })
        lastMonth = month
      }
    }
  }

  return { weeks, monthLabels, total }
}

export function generateFallbackContributions(year = new Date().getFullYear()): ContributionDay[] {
  const days: ContributionDay[] = []
  const start = new Date(Date.UTC(year, 0, 1))
  const end = new Date(Date.UTC(year, 11, 31))

  let idx = 0
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10)
    const seed = (idx * 17 + (idx % 7) * 13) % 19
    const level = (seed < 7 ? 0 : seed < 12 ? 1 : seed < 15 ? 2 : seed < 18 ? 3 : 4) as 0 | 1 | 2 | 3 | 4
    const count = level === 0 ? 0 : level * 2 + (seed % 3)
    days.push({ date: iso, count, level })
    idx += 1
  }
  return days
}
