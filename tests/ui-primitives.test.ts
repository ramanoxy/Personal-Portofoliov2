import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import LightboxModal from '~/components/LightboxModal.vue'
import ContactPopover from '~/components/ContactPopover.vue'
import ThemeToggle from '~/components/ThemeToggle.vue'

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

  it('triggers diagonal chop View Transition when toggling theme in ThemeToggle', async () => {
    const colorMode = { value: 'light', preference: 'light' }
    ;(globalThis as unknown as { useColorMode?: () => typeof colorMode }).useColorMode = () => colorMode

    const animateSpy = vi.fn()
    document.documentElement.animate = animateSpy
    const startViewTransitionSpy = vi.fn((cb: () => void | Promise<void>) => {
      const ready = Promise.resolve(cb())
      return { ready }
    })
    ;(document as unknown as { startViewTransition?: typeof startViewTransitionSpy }).startViewTransition =
      startViewTransitionSpy

    const wrapper = mount(ThemeToggle)
    await wrapper.find('button[data-testid="theme-toggle-btn"]').trigger('click')
    await flushPromises()

    expect(startViewTransitionSpy).toHaveBeenCalledTimes(1)
    expect(colorMode.preference).toBe('dark')
    expect(animateSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        clipPath: [
          'polygon(-20% 0%, 0% 0%, -20% 100%, -20% 100%)',
          'polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)'
        ]
      }),
      expect.objectContaining({
        pseudoElement: '::view-transition-new(root)'
      })
    )
    wrapper.unmount()
  })
})
