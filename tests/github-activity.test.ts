import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { extractGithubUsername, buildContributionWeeks, type ContributionDay } from '~/utils/github'
import GitHubActivity from '~/components/GitHubActivity.vue'

describe('GitHub Activity helpers & component', () => {
  it('extracts GitHub username from profile URL', () => {
    expect(extractGithubUsername('https://github.com/ramanoxy')).toBe('ramanoxy')
    expect(extractGithubUsername('https://github.com/ramanoxy/')).toBe('ramanoxy')
    expect(extractGithubUsername('ramanoxy')).toBe('ramanoxy')
    expect(extractGithubUsername('')).toBe('')
  })

  it('groups contribution days into 7-day week columns and calculates total', () => {
    const days: ContributionDay[] = [
      { date: '2026-01-04', count: 2, level: 1 },
      { date: '2026-01-05', count: 5, level: 3 },
      { date: '2026-01-06', count: 0, level: 0 },
      { date: '2026-01-07', count: 1, level: 1 },
      { date: '2026-01-08', count: 3, level: 2 },
      { date: '2026-01-09', count: 0, level: 0 },
      { date: '2026-01-10', count: 4, level: 2 },
      { date: '2026-01-11', count: 6, level: 4 }
    ]

    const result = buildContributionWeeks(days)
    expect(result.weeks).toHaveLength(2)
    expect(result.weeks[0]).toHaveLength(7)
    expect(result.weeks[1]).toHaveLength(1)
    expect(result.total).toBe(21)
  })

  describe('GitHubActivity component', () => {
    const originalFetch = globalThis.fetch

    beforeEach(() => {
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          total: { '2026': 1212 },
          contributions: [
            { date: '2026-01-01', count: 4, level: 2 },
            { date: '2026-12-31', count: 8, level: 4 }
          ]
        })
      }) as unknown as typeof fetch
    })

    afterEach(() => {
      globalThis.fetch = originalFetch
    })

    it('renders fetched Jan-Dec contribution total and square heatmap cells', async () => {
      const wrapper = mount(GitHubActivity, {
        props: {
          githubUrl: 'https://github.com/ramanoxy',
          year: 2026
        }
      })

      await flushPromises()
      expect(wrapper.text()).toContain('1,212 contributions in 2026')
      const cells = wrapper.findAll('[data-testid="gh-cell"]')
      expect(cells.length).toBeGreaterThanOrEqual(2)
      expect(cells[0].classes()).toContain('rounded-[2px]')
    })
  })
})
