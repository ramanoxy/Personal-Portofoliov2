import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProfileAvatar from '~/components/ProfileAvatar.vue'
import ProjectCard from '~/components/ProjectCard.vue'

describe('Home components', () => {
  it('toggles ProfileAvatar revealed state on click and displays availability badge', async () => {
    const wrapper = mount(ProfileAvatar, {
      props: {
        stylizedSrc: '/images/avatar-stylized.svg',
        photoSrc: '/images/avatar-photo.svg',
        alt: 'Alex Pratama',
        availabilityText: 'Available for work',
        isAvailable: true
      }
    })

    const btn = wrapper.find('button[data-testid="avatar-reveal-btn"]')
    expect(btn.attributes('aria-pressed')).toBe('false')
    expect(btn.classes()).toContain('sm:h-32')
    expect(wrapper.text()).toContain('Available for work')
    expect(wrapper.find('[data-testid="pixel-transition-grid"]').exists()).toBe(false)

    expect(wrapper.text()).not.toContain('Tap to reveal')
    await btn.trigger('click')
    expect(btn.attributes('aria-pressed')).toBe('true')
    expect(wrapper.text()).not.toContain('Revealed')
    expect(wrapper.find('[data-testid="pixel-transition-grid"]').exists()).toBe(true)
  })

  it('omits optional Live and Repo links in ProjectCard when empty', () => {
    const wrapper = mount(ProjectCard, {
      props: {
        project: {
          title: 'Internal Tool',
          slug: 'internal-tool',
          summary: 'Private automation CLI',
          category: 'Backend',
          techStack: ['TypeScript', 'Node.js'],
          thumbnail: '/images/project-placeholder.svg',
          liveUrl: '',
          repoUrl: '',
          featured: true,
          order: 1
        }
      }
    })

    expect(wrapper.text()).toContain('Internal Tool')
    expect(wrapper.text()).not.toContain('Live')
    expect(wrapper.text()).not.toContain('Repo')
  })
})
