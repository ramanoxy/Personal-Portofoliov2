import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LightboxModal from '~/components/LightboxModal.vue'
import ContactPopover from '~/components/ContactPopover.vue'

describe('UI primitives', () => {
  it('renders LightboxModal when open and emits close on Escape, button, and backdrop', async () => {
    const wrapper = mount(LightboxModal, {
      props: {
        isOpen: true,
        imageSrc: '/images/cert-placeholder.svg',
        title: 'AWS Certified Cloud Practitioner',
        subtitle: 'Amazon Web Services · 2024',
        credentialUrl: 'https://aws.amazon.com/verification'
      },
      global: {
        stubs: { Teleport: true }
      }
    })

    expect(wrapper.text()).toContain('AWS Certified Cloud Practitioner')
    expect(wrapper.find('a[href="https://aws.amazon.com/verification"]').exists()).toBe(true)

    await wrapper.find('button[aria-label="Close lightbox"]').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)

    await wrapper.find('[data-testid="lightbox-backdrop"]').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(2)

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(wrapper.emitted('close')).toHaveLength(3)
    wrapper.unmount()
  })

  it('toggles ContactPopover and closes on Escape', async () => {
    const wrapper = mount(ContactPopover, {
      props: {
        email: 'hello@example.com',
        linkedinUrl: 'https://linkedin.com/in/your-username',
        scheduleUrl: 'https://cal.com/your-username',
        ctaLabel: 'Work with Me'
      }
    })

    expect(wrapper.find('[data-testid="contact-dialog"]').exists()).toBe(false)

    await wrapper.find('button[data-testid="contact-trigger"]').trigger('click')
    expect(wrapper.find('[data-testid="contact-dialog"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('hello@example.com')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[data-testid="contact-dialog"]').exists()).toBe(false)
    wrapper.unmount()
  })
})
