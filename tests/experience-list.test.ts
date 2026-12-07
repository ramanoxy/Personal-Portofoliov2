import { describe, it, expect, beforeAll, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ExperienceList from '~/components/ExperienceList.vue'

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn()
    }))
  })
  window.scrollTo = vi.fn()
})

const sampleExperiences = [
  {
    role: 'Committee — Google Student Ambassador 2.0',
    company: 'Universitas Tiga Serangkai',
    period: 'Jun 2026',
    location: 'GSA Tech Talk: Stitch & Antigravity',
    description: 'Panitia penyelenggara sesi GSA Tech Talk 2.0.',
    order: 1
  },
  {
    role: 'Member & Study Jam Participant',
    company: 'GDGoC Widyatama University',
    period: '2025 — 2026',
    location: 'Study Jam 1.0',
    description: 'Aktif berpartisipasi dalam komunitas GDGoC.',
    order: 2
  }
]

describe('ExperienceList', () => {
  it('renders experience cards with role, company, location, and period badge', () => {
    const wrapper = mount(ExperienceList, {
      props: { items: sampleExperiences }
    })

    expect(wrapper.text()).toContain('Committee — Google Student Ambassador 2.0')
    expect(wrapper.text()).toContain('Universitas Tiga Serangkai')
    expect(wrapper.text()).toContain('Jun 2026')
    expect(wrapper.text()).toContain('GDGoC Widyatama University')
  })

  it('opens the first experience by default and toggles another item on click', async () => {
    const wrapper = mount(ExperienceList, {
      props: { items: sampleExperiences }
    })

    const triggers = wrapper.findAll('button[data-testid="experience-trigger"]')
    expect(triggers).toHaveLength(2)
    expect(triggers[0].attributes('aria-expanded')).toBe('true')
    expect(triggers[1].attributes('aria-expanded')).toBe('false')

    await triggers[1].trigger('click')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')
  })

  it('handles empty experience list safely', () => {
    const wrapper = mount(ExperienceList, {
      props: { items: [] }
    })
    expect(wrapper.findAll('button[data-testid="experience-trigger"]')).toHaveLength(0)
  })
})
