import { describe, it, expect } from 'vitest'
import {
  filterProjects,
  paginateItems,
  sortByOrder,
  normalizeProfile,
  normalizeProjects,
  normalizeExperiences,
  normalizeTechStack,
  normalizeCertifications,
  buildWhatsappUrl,
  getPortfolioContent
} from '~/utils/content'

describe('content helpers', () => {
  it('sorts items by order ascending without mutating input', () => {
    const input = [
      { id: 'b', order: 2 },
      { id: 'a', order: 1 },
      { id: 'c', order: 3 }
    ]
    const sorted = sortByOrder(input)
    expect(sorted.map((item) => item.id)).toEqual(['a', 'b', 'c'])
    expect(input.map((item) => item.id)).toEqual(['b', 'a', 'c'])
  })

  it('filters projects by category and returns all for "All"', () => {
    const projects = normalizeProjects([
      { title: 'API Gateway', category: 'Backend', order: 1 },
      { title: 'SaaS App', category: 'Fullstack', order: 2 },
      { title: 'UI Kit', category: 'Frontend', order: 3 }
    ])

    expect(filterProjects(projects, 'All')).toHaveLength(3)
    expect(filterProjects(projects, 'Fullstack').map((p) => p.title)).toEqual(['SaaS App'])
    expect(filterProjects(projects, 'Mobile')).toEqual([])
  })

  it('paginates items and clamps out-of-range page numbers', () => {
    const items = [1, 2, 3, 4, 5, 6, 7]
    const page2 = paginateItems(items, 2, 4)
    expect(page2.items).toEqual([5, 6, 7])
    expect(page2.totalPages).toBe(2)
    expect(page2.currentPage).toBe(2)

    const clamped = paginateItems(items, 99, 4)
    expect(clamped.currentPage).toBe(2)
    expect(clamped.items).toEqual([5, 6, 7])

    const empty = paginateItems([], 2, 4)
    expect(empty.totalPages).toBe(1)
    expect(empty.currentPage).toBe(1)
    expect(empty.items).toEqual([])
  })

  it('handles missing optional fields safely in normalizers', () => {
    const profile = normalizeProfile({ name: 'Alex' })
    expect(profile.name).toBe('Alex')
    expect(profile.monogram).toBe('AL')
    expect(profile.highlights).toEqual([])
    expect(profile.socialLinks).toEqual({
      github: '',
      linkedin: '',
      email: '',
      whatsapp: '',
      scheduleUrl: ''
    })
    expect(buildWhatsappUrl('0812-3456-7890')).toBe('https://wa.me/6281234567890')
    expect(buildWhatsappUrl('https://wa.me/6281234567890')).toBe('https://wa.me/6281234567890')
    expect(buildWhatsappUrl('')).toBe('')

    const projects = normalizeProjects([{ title: 'Minimal', summary: 'Test' }])
    expect(projects[0].liveUrl).toBe('')
    expect(projects[0].repoUrl).toBe('')
    expect(projects[0].techStack).toEqual([])
    expect(projects[0].featured).toBe(false)

    const exps = normalizeExperiences([{ role: 'Dev', company: 'Acme' }])
    expect(exps[0].period).toBe('')

    const stack = normalizeTechStack([{ name: 'Vue 3' }])
    expect(stack[0].category).toBe('Frontend')

    const certs = normalizeCertifications([{ title: 'AWS CCP' }])
    expect(certs[0].credentialUrl).toBe('')
  })

  it('loads seed portfolio content sorted by order', () => {
    const data = getPortfolioContent()
    expect(data.profile.name.length).toBeGreaterThan(0)
    expect(Array.isArray(data.experiences)).toBe(true)
    expect(data.projects.length).toBeGreaterThanOrEqual(1)
    expect(data.techStack.length).toBeGreaterThanOrEqual(1)
    expect(data.certifications.length).toBeGreaterThanOrEqual(1)
  })
})
