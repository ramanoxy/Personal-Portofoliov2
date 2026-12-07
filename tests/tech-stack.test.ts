import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { resolveTechIconSlug, getTechLogoUrl } from '~/utils/techIcons'
import TechStackMarquee from '~/components/TechStackMarquee.vue'

describe('Tech stack icons', () => {
  it('resolves Simple Icons slugs for common tech stack names', () => {
    expect(resolveTechIconSlug('Nuxt 4')).toBe('nuxtdotjs')
    expect(resolveTechIconSlug('Vue.js 3')).toBe('vuedotjs')
    expect(resolveTechIconSlug('Tailwind CSS')).toBe('tailwindcss')
    expect(resolveTechIconSlug('HTML5')).toBe('html5')
    expect(resolveTechIconSlug('Bootstrap')).toBe('bootstrap')
    expect(resolveTechIconSlug('Laravel')).toBe('laravel')
    expect(resolveTechIconSlug('PHP')).toBe('php')
    expect(resolveTechIconSlug('JavaScript')).toBe('javascript')
    expect(resolveTechIconSlug('Python')).toBe('python')
    expect(resolveTechIconSlug('MySQL')).toBe('mysql')
    expect(resolveTechIconSlug('UI/UX Design')).toBe('figma')
    expect(resolveTechIconSlug('Custom Proprietary Tool')).toBe('')
  })

  it('builds logo URL when slug is known and returns empty string otherwise', () => {
    expect(getTechLogoUrl('Laravel')).toBe('https://cdn.simpleicons.org/laravel')
    expect(getTechLogoUrl('Custom Proprietary Tool')).toBe('')
  })

  it('renders logo images in TechStackMarquee for known stacks', () => {
    const wrapper = mount(TechStackMarquee, {
      props: {
        items: [
          { name: 'Nuxt 4', category: 'Frontend', order: 1 },
          { name: 'Laravel', category: 'Backend', order: 2 },
          { name: 'Custom Tool', category: 'Tools', order: 3 }
        ]
      }
    })

    const nuxtImg = wrapper.find('img[alt="Nuxt 4 logo"]')
    expect(nuxtImg.exists()).toBe(true)
    expect(nuxtImg.attributes('src')).toBe('https://cdn.simpleicons.org/nuxtdotjs')

    const laravelImg = wrapper.find('img[alt="Laravel logo"]')
    expect(laravelImg.exists()).toBe(true)
    expect(laravelImg.attributes('src')).toBe('https://cdn.simpleicons.org/laravel')

    expect(wrapper.find('img[alt="Custom Tool logo"]').exists()).toBe(false)
  })
})
