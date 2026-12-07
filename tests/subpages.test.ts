import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectsPage from '~/pages/projects.vue'
import CertificationsPage from '~/pages/certifications.vue'

describe('Subpages', () => {
  it('filters projects by category on /projects', async () => {
    const wrapper = mount(ProjectsPage, {
      global: {
        stubs: {
          NuxtLink: { template: '<a><slot /></a>' }
        }
      }
    })

    expect(wrapper.text()).toContain('Flight Booking App')
    expect(wrapper.text()).toContain('Web Expense Tracker')

    const fullstackBtn = wrapper.find('button[data-testid="filter-Fullstack"]')
    expect(fullstackBtn.exists()).toBe(true)
    await fullstackBtn.trigger('click')

    expect(wrapper.text()).toContain('Flight Booking App')
    expect(wrapper.text()).not.toContain('Web Expense Tracker')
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
    const previewBtn = wrapper.find('button[aria-label*="Dicoding Indonesia"]')
    await previewBtn.trigger('click')

    expect(wrapper.find('[data-testid="lightbox-backdrop"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="lightbox-backdrop"]').text()).toContain('Dicoding Indonesia')
  })
})
