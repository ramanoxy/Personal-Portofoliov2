import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectsPage from '~/pages/projects.vue'
import CertificationsPage from '~/pages/certifications.vue'

describe('Subpages', () => {
  it('filters projects by category and resets pagination to page 1', async () => {
    const wrapper = mount(ProjectsPage, {
      global: {
        stubs: {
          NuxtLink: { template: '<a><slot /></a>' }
        }
      }
    })

    // Seed data has 7 projects -> page 2 button should exist (pageSize = 6)
    const page2Btn = wrapper.find('button[data-testid="page-2"]')
    expect(page2Btn.exists()).toBe(true)
    await page2Btn.trigger('click')
    expect(page2Btn.attributes('aria-current')).toBe('page')

    // Switch category filter to Fullstack -> should reset to page 1 and show Fullstack projects
    const fullstackBtn = wrapper.find('button[data-testid="filter-Fullstack"]')
    expect(fullstackBtn.exists()).toBe(true)
    await fullstackBtn.trigger('click')

    expect(wrapper.text()).toContain('PulseMetrics SaaS')
    expect(wrapper.text()).not.toContain('EdgeRate Limiter')
  })

  it('opens LightboxModal when clicking a certification thumbnail on /certifications', async () => {
    const wrapper = mount(CertificationsPage, {
      global: {
        stubs: {
          NuxtLink: { template: '<a><slot /></a>' },
          Teleport: true
        }
      }
    })

    expect(wrapper.find('[data-testid="lightbox-backdrop"]').exists()).toBe(false)
    const previewBtn = wrapper.find('button[aria-label*="AWS Certified Cloud Practitioner"]')
    await previewBtn.trigger('click')

    expect(wrapper.find('[data-testid="lightbox-backdrop"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="lightbox-backdrop"]').text()).toContain('AWS Certified Cloud Practitioner')
  })
})
