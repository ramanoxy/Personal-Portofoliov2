import profileRaw from '~/content/profile.json'
import experiencesRaw from '~/content/experiences.json'
import projectsRaw from '~/content/projects.json'
import techStackRaw from '~/content/tech-stack.json'
import certificationsRaw from '~/content/certifications.json'

export interface SocialLinks {
  github: string
  linkedin: string
  email: string
  whatsapp: string
  scheduleUrl: string
}

export interface HighlightStat {
  value: string
  label: string
}

export interface ProfileData {
  name: string
  monogram: string
  tagline: string
  headline: string
  availabilityText: string
  isAvailable: boolean
  bio: string[]
  highlights: HighlightStat[]
  avatarStylized: string
  avatarPhoto: string
  resumeUrl: string
  socialLinks: SocialLinks
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  description: string
  order: number
}

export interface ProjectItem {
  title: string
  slug: string
  summary: string
  category: string
  techStack: string[]
  thumbnail: string
  liveUrl: string
  repoUrl: string
  featured: boolean
  order: number
}

export interface TechStackItem {
  name: string
  category: string
  order: number
}

export interface CertificationItem {
  title: string
  issuer: string
  date: string
  credentialUrl: string
  image: string
  featured: boolean
  order: number
}

export interface PortfolioContent {
  profile: ProfileData
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  techStack: TechStackItem[]
  certifications: CertificationItem[]
}

export function sortByOrder<T extends { order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order)
}

function buildMonogram(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'DEV'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

export function normalizeProfile(raw: Record<string, unknown> = {}): ProfileData {
  const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name : 'Developer'
  const social = (raw.socialLinks && typeof raw.socialLinks === 'object'
    ? raw.socialLinks
    : {}) as Record<string, unknown>

  return {
    name,
    monogram:
      typeof raw.monogram === 'string' && raw.monogram.trim()
        ? raw.monogram
        : buildMonogram(name),
    tagline: typeof raw.tagline === 'string' ? raw.tagline : '',
    headline: typeof raw.headline === 'string' ? raw.headline : '',
    availabilityText:
      typeof raw.availabilityText === 'string' && raw.availabilityText.trim()
        ? raw.availabilityText
        : 'Available for work',
    isAvailable: typeof raw.isAvailable === 'boolean' ? raw.isAvailable : true,
    bio: Array.isArray(raw.bio) ? raw.bio.filter((p): p is string => typeof p === 'string') : [],
    highlights: Array.isArray(raw.highlights)
      ? raw.highlights
          .filter((h): h is Record<string, unknown> => Boolean(h && typeof h === 'object'))
          .map((h) => ({
            value: typeof h.value === 'string' ? h.value : '',
            label: typeof h.label === 'string' ? h.label : ''
          }))
      : [],
    avatarStylized:
      typeof raw.avatarStylized === 'string' && raw.avatarStylized.trim()
        ? raw.avatarStylized
        : '/images/avatar-stylized.svg',
    avatarPhoto:
      typeof raw.avatarPhoto === 'string' && raw.avatarPhoto.trim()
        ? raw.avatarPhoto
        : '/images/avatar-photo.svg',
    resumeUrl: typeof raw.resumeUrl === 'string' ? raw.resumeUrl : '',
    socialLinks: {
      github: typeof social.github === 'string' ? social.github : '',
      linkedin: typeof social.linkedin === 'string' ? social.linkedin : '',
      email: typeof social.email === 'string' ? social.email : '',
      whatsapp: typeof social.whatsapp === 'string' ? social.whatsapp : '',
      scheduleUrl: typeof social.scheduleUrl === 'string' ? social.scheduleUrl : ''
    }
  }
}

export function normalizeExperiences(rawItems: Array<Record<string, unknown>> = []): ExperienceItem[] {
  return sortByOrder(
    rawItems.map((item, idx) => ({
      role: typeof item.role === 'string' ? item.role : '',
      company: typeof item.company === 'string' ? item.company : '',
      period: typeof item.period === 'string' ? item.period : '',
      location: typeof item.location === 'string' ? item.location : '',
      description: typeof item.description === 'string' ? item.description : '',
      order: typeof item.order === 'number' ? item.order : idx + 1
    }))
  )
}

export function normalizeProjects(rawItems: Array<Record<string, unknown>> = []): ProjectItem[] {
  return sortByOrder(
    rawItems.map((item, idx) => ({
      title: typeof item.title === 'string' ? item.title : 'Untitled Project',
      slug: typeof item.slug === 'string' ? item.slug : `project-${idx + 1}`,
      summary: typeof item.summary === 'string' ? item.summary : '',
      category: typeof item.category === 'string' && item.category.trim() ? item.category : 'Fullstack',
      techStack: Array.isArray(item.techStack)
        ? item.techStack.filter((t): t is string => typeof t === 'string')
        : [],
      thumbnail:
        typeof item.thumbnail === 'string' && item.thumbnail.trim()
          ? item.thumbnail
          : '/images/project-placeholder.svg',
      liveUrl: typeof item.liveUrl === 'string' ? item.liveUrl : '',
      repoUrl: typeof item.repoUrl === 'string' ? item.repoUrl : '',
      featured: typeof item.featured === 'boolean' ? item.featured : false,
      order: typeof item.order === 'number' ? item.order : idx + 1
    }))
  )
}

export function normalizeTechStack(rawItems: Array<Record<string, unknown>> = []): TechStackItem[] {
  return sortByOrder(
    rawItems.map((item, idx) => ({
      name: typeof item.name === 'string' ? item.name : '',
      category: typeof item.category === 'string' && item.category.trim() ? item.category : 'Frontend',
      order: typeof item.order === 'number' ? item.order : idx + 1
    }))
  )
}

export function normalizeCertifications(rawItems: Array<Record<string, unknown>> = []): CertificationItem[] {
  return sortByOrder(
    rawItems.map((item, idx) => ({
      title: typeof item.title === 'string' ? item.title : 'Certification',
      issuer: typeof item.issuer === 'string' ? item.issuer : '',
      date: typeof item.date === 'string' ? item.date : '',
      credentialUrl: typeof item.credentialUrl === 'string' ? item.credentialUrl : '',
      image:
        typeof item.image === 'string' && item.image.trim()
          ? item.image
          : '/images/cert-placeholder.svg',
      featured: typeof item.featured === 'boolean' ? item.featured : false,
      order: typeof item.order === 'number' ? item.order : idx + 1
    }))
  )
}

export function filterProjects(projects: ProjectItem[], category: string): ProjectItem[] {
  if (!category || category === 'All') return projects
  return projects.filter((p) => p.category.toLowerCase() === category.toLowerCase())
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
): { items: T[]; totalPages: number; currentPage: number } {
  const safeSize = Math.max(1, pageSize)
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize))
  const currentPage = Math.min(Math.max(1, page), totalPages)
  const start = (currentPage - 1) * safeSize
  return {
    items: items.slice(start, start + safeSize),
    totalPages,
    currentPage
  }
}

export function buildWhatsappUrl(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
  const digits = trimmed.replace(/\D/g, '')
  if (!digits) return ''
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits
  return `https://wa.me/${normalized}`
}

export function getPortfolioContent(): PortfolioContent {
  return {
    profile: normalizeProfile(profileRaw as Record<string, unknown>),
    experiences: normalizeExperiences((experiencesRaw as { items?: Array<Record<string, unknown>> }).items ?? []),
    projects: normalizeProjects((projectsRaw as { items?: Array<Record<string, unknown>> }).items ?? []),
    techStack: normalizeTechStack((techStackRaw as { items?: Array<Record<string, unknown>> }).items ?? []),
    certifications: normalizeCertifications((certificationsRaw as { items?: Array<Record<string, unknown>> }).items ?? [])
  }
}
