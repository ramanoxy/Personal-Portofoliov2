<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowRight, ChevronRight, Github, Linkedin, Mail, BadgeCheck } from 'lucide-vue-next'
import { Blur } from '@animate-ui/vue/primitives/effects/blur'
import { Fade } from '@animate-ui/vue/primitives/effects/fade'
import { Slide } from '@animate-ui/vue/primitives/effects/slide'
import { Magnetic } from '@animate-ui/vue/primitives/effects/magnetic'
import { Tilt, TiltContent } from '@animate-ui/vue/primitives/effects/tilt'
import { getPortfolioContent, type CertificationItem } from '~/utils/content'

const { profile, experiences, projects, techStack, certifications } = getPortfolioContent()

const featuredProjects = computed(() => {
  const featured = projects.filter((p) => p.featured)
  return (featured.length > 0 ? featured : projects).slice(0, 4)
})

const featuredCertifications = computed(() => {
  const featured = certifications.filter((c) => c.featured)
  return (featured.length > 0 ? featured : certifications).slice(0, 2)
})

const activeCert = ref<CertificationItem | null>(null)

const highlightStats = computed(() => {
  if (profile.highlights.length > 0) return profile.highlights
  return [
    { value: `${projects.length}+`, label: 'Featured Projects' },
    { value: `${certifications.length}+`, label: 'Certificates' },
    { value: `${techStack.length}+`, label: 'Tech Stacks' }
  ]
})
</script>

<template>
  <div class="space-y-14">
    <!-- Hero & Interactive Profile -->
    <Blur :initial-blur="8">
      <Slide direction="up" :offset="24">
        <Fade>
          <section class="space-y-5">
            <div class="flex flex-row items-center gap-3.5 sm:gap-5">
              <ProfileAvatar
                :stylized-src="profile.avatarStylized"
                :photo-src="profile.avatarPhoto"
                :alt="profile.name"
              />

              <div class="min-w-0 flex-1">
                <div class="flex items-start gap-1.5 sm:items-center sm:gap-2">
                  <h1 class="text-base font-bold tracking-tight leading-snug text-neutral-900 sm:text-2xl dark:text-neutral-50">
                    {{ profile.name }}
                  </h1>
                  <BadgeCheck class="mt-0.5 h-4 w-4 shrink-0 text-[#0ea5e9] sm:mt-0 sm:h-5 sm:w-5" aria-label="Verified profile" />
                </div>
                <p class="mt-1 text-xs leading-relaxed text-neutral-500 sm:text-sm dark:text-neutral-400">
                  {{ profile.tagline }}
                </p>
              </div>
            </div>

            <p class="text-lg font-medium tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-xl">
              {{ profile.headline }}
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic :strength="0.12" :range="45" :only-on-hover="true" :spring-options="{ stiffness: 140, damping: 20 }">
                <a
                  :href="profile.resumeUrl || '/resume.pdf'"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-opacity duration-200 hover:opacity-90 dark:bg-white dark:text-neutral-900"
                >
                  <span>View Resume</span>
                  <ChevronRight class="h-3.5 w-3.5" />
                </a>
              </Magnetic>

              <Magnetic :strength="0.12" :range="45" :only-on-hover="true" :spring-options="{ stiffness: 140, damping: 20 }">
                <NuxtLink
                  to="/projects"
                  class="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3.5 py-2 text-xs font-medium text-neutral-700 transition-colors duration-200 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-300"
                >
                  <span>Explore Projects</span>
                  <ArrowRight class="h-3.5 w-3.5" />
                </NuxtLink>
              </Magnetic>

              <div class="flex items-center gap-2 pl-1">
                <Magnetic v-if="profile.socialLinks.github" :strength="0.12" :range="40" :only-on-hover="true" :spring-options="{ stiffness: 140, damping: 20 }">
                  <a
                    :href="profile.socialLinks.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors duration-200 hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-400"
                  >
                    <Github class="h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic v-if="profile.socialLinks.linkedin" :strength="0.12" :range="40" :only-on-hover="true" :spring-options="{ stiffness: 140, damping: 20 }">
                  <a
                    :href="profile.socialLinks.linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors duration-200 hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-400"
                  >
                    <Linkedin class="h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic v-if="profile.socialLinks.email" :strength="0.12" :range="40" :only-on-hover="true" :spring-options="{ stiffness: 140, damping: 20 }">
                  <a
                    :href="`mailto:${profile.socialLinks.email}`"
                    aria-label="Email"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors duration-200 hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-400"
                  >
                    <Mail class="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </div>

            <!-- Highlight Stat Cards -->
            <div
              v-if="highlightStats.length"
              class="grid grid-cols-3 gap-2 pt-4 sm:gap-3"
            >
              <Tilt
                v-for="stat in highlightStats"
                :key="stat.label"
                :max-tilt="8"
                :perspective="800"
              >
                <TiltContent>
                  <div
                    class="h-full rounded-xl border border-neutral-200 bg-white p-3 transition-colors hover:border-neutral-400 sm:p-4 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:hover:border-neutral-600"
                  >
                    <p class="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-50">
                      <template v-if="stat.value.endsWith('+')">
                        <span>{{ stat.value.slice(0, -1) }}</span><span class="text-[#0ea5e9]">+</span>
                      </template>
                      <template v-else>
                        {{ stat.value }}
                      </template>
                    </p>
                    <p class="mt-1 text-[11px] leading-snug text-neutral-500 sm:text-xs dark:text-neutral-400">
                      {{ stat.label }}
                    </p>
                  </div>
                </TiltContent>
              </Tilt>
            </div>
          </section>
        </Fade>
      </Slide>
    </Blur>

    <!-- About -->
    <Blur v-if="profile.bio.length" :initial-blur="6" :delay="60" :in-view="true" :in-view-once="true">
      <Slide direction="up" :offset="24" :delay="60" :in-view="true" :in-view-once="true">
        <Fade :delay="60" :in-view="true" :in-view-once="true">
          <section class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
            <SectionHeading title="About" />
            <div class="space-y-3 text-justify text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              <p v-for="(paragraph, idx) in profile.bio" :key="idx">
                {{ paragraph }}
              </p>
            </div>
          </section>
        </Fade>
      </Slide>
    </Blur>

    <!-- Experience -->
    <Blur :initial-blur="6" :delay="80" :in-view="true" :in-view-once="true">
      <Slide direction="up" :offset="24" :delay="80" :in-view="true" :in-view-once="true">
        <Fade :delay="80" :in-view="true" :in-view-once="true">
          <section id="experience" class="scroll-mt-20 border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
            <SectionHeading title="Experience" />
            <ExperienceList :items="experiences" />
          </section>
        </Fade>
      </Slide>
    </Blur>

    <!-- Featured Projects -->
    <Blur :initial-blur="6" :delay="80" :in-view="true" :in-view-once="true">
      <Slide direction="up" :offset="24" :delay="80" :in-view="true" :in-view-once="true">
        <Fade :delay="80" :in-view="true" :in-view-once="true">
          <section class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
            <SectionHeading
              title="Featured Projects"
              action-label="View All Projects"
              action-to="/projects"
            />
            <div class="grid gap-4 sm:grid-cols-2">
              <ProjectCard
                v-for="project in featuredProjects"
                :key="project.slug"
                :project="project"
              />
            </div>
          </section>
        </Fade>
      </Slide>
    </Blur>

    <!-- Tech Stack -->
    <Blur :initial-blur="6" :delay="80" :in-view="true" :in-view-once="true">
      <Slide direction="up" :offset="24" :delay="80" :in-view="true" :in-view-once="true">
        <Fade :delay="80" :in-view="true" :in-view-once="true">
          <section class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
            <SectionHeading title="Tech Stack" />
            <TechStackMarquee :items="techStack" />
          </section>
        </Fade>
      </Slide>
    </Blur>

    <!-- Featured Certifications -->
    <Blur :initial-blur="6" :delay="80" :in-view="true" :in-view-once="true">
      <Slide direction="up" :offset="24" :delay="80" :in-view="true" :in-view-once="true">
        <Fade :delay="80" :in-view="true" :in-view-once="true">
          <section class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
            <SectionHeading
              title="Certifications"
              action-label="View All Certifications"
              action-to="/certifications"
            />
            <div class="grid gap-4 sm:grid-cols-2">
              <CertificationCard
                v-for="cert in featuredCertifications"
                :key="cert.title"
                :certification="cert"
                @open="activeCert = $event"
              />
            </div>
          </section>
        </Fade>
      </Slide>
    </Blur>

    <!-- GitHub Activity -->
    <Blur v-if="profile.socialLinks.github" :initial-blur="6" :delay="80" :in-view="true" :in-view-once="true">
      <Slide direction="up" :offset="24" :delay="80" :in-view="true" :in-view-once="true">
        <Fade :delay="80" :in-view="true" :in-view-once="true">
          <section class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
            <SectionHeading title="GitHub Activity" />
            <GitHubActivity :github-url="profile.socialLinks.github" />
          </section>
        </Fade>
      </Slide>
    </Blur>

    <LightboxModal
      :is-open="Boolean(activeCert)"
      :image-src="activeCert?.image ?? ''"
      :title="activeCert?.title ?? ''"
      :subtitle="activeCert ? `${activeCert.issuer}${activeCert.date ? ` · ${activeCert.date}` : ''}` : ''"
      :credential-url="activeCert?.credentialUrl"
      @close="activeCert = null"
    />
  </div>
</template>
