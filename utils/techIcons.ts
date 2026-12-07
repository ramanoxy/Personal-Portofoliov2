const TECH_ICON_MAP: Record<string, string> = {
  'nuxt': 'nuxtdotjs',
  'nuxt 3': 'nuxtdotjs',
  'nuxt 4': 'nuxtdotjs',
  'nuxtjs': 'nuxtdotjs',
  'vue': 'vuedotjs',
  'vue 3': 'vuedotjs',
  'vue.js': 'vuedotjs',
  'vue.js 3': 'vuedotjs',
  'tailwind': 'tailwindcss',
  'tailwind css': 'tailwindcss',
  'html': 'html5',
  'html5': 'html5',
  'css': 'css3',
  'css3': 'css3',
  'bootstrap': 'bootstrap',
  'laravel': 'laravel',
  'php': 'php',
  'javascript': 'javascript',
  'js': 'javascript',
  'typescript': 'typescript',
  'ts': 'typescript',
  'python': 'python',
  'mysql': 'mysql',
  'postgresql': 'postgresql',
  'postgres': 'postgresql',
  'sqlite': 'sqlite',
  'redis': 'redis',
  'supabase': 'supabase',
  'firebase': 'firebase',
  'node.js': 'nodedotjs',
  'nodejs': 'nodedotjs',
  'react': 'react',
  'next.js': 'nextdotjs',
  'nextjs': 'nextdotjs',
  'docker': 'docker',
  'git': 'git',
  'github': 'github',
  'git & github': 'github',
  'vercel': 'vercel',
  'vitest': 'vitest',
  'vite': 'vite',
  'figma': 'figma',
  'ui/ux design': 'figma',
  'ui/ux': 'figma'
}

export function resolveTechIconSlug(name: string): string {
  const key = name.trim().toLowerCase()
  return TECH_ICON_MAP[key] ?? ''
}

export function getTechLogoUrl(name: string): string {
  const slug = resolveTechIconSlug(name)
  return slug ? `https://cdn.simpleicons.org/${slug}` : ''
}
