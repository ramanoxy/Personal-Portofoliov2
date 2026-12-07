<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowRight, Github, Linkedin, Mail, FileText, BadgeCheck } from 'lucide-vue-next'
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
</script>

<template>
  <div class="space-y-14">
    <!-- Hero & Interactive Profile -->
    <section
      v-motion
      :initial="{ opacity: 0, y: 10 }"
      :enter="{ opacity: 1, y: 0, transition: { duration: 250 } }"
      class="space-y-5"
    >
      <ProfileAvatar
        :stylized-src="profile.avatarStylized"
        :photo-src="profile.avatarPhoto"
        :alt="profile.name"
        :availability-text="profile.availabilityText"
        :is-available="profile.isAvailable"
      />

      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
            {{ profile.name }}
          </h1>
          <BadgeCheck class="h-5 w-5 text-[#0ea5e9]" aria-label="Verified profile" />
        </div>
        <p class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          {{ profile.tagline }}
        </p>
      </div>

      <p class="text-lg font-medium tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-xl">
        {{ profile.headline }}
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-neutral-900"
        >
          <span>Explore Projects</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </NuxtLink>

        <a
          v-if="profile.resumeUrl"
          :href="profile.resumeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3.5 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-300"
        >
          <FileText class="h-3.5 w-3.5" />
          <span>Resume</span>
        </a>

        <div class="flex items-center gap-2 pl-1">
          <a
            v-if="profile.socialLinks.github"
            :href="profile.socialLinks.github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-400"
          >
            <Github class="h-4 w-4" />
          </a>
          <a
            v-if="profile.socialLinks.linkedin"
            :href="profile.socialLinks.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-400"
          >
            <Linkedin class="h-4 w-4" />
          </a>
          <a
            v-if="profile.socialLinks.email"
            :href="`mailto:${profile.socialLinks.email}`"
            aria-label="Email"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:border-[#0ea5e9] hover:text-[#0ea5e9] dark:border-neutral-800 dark:text-neutral-400"
          >
            <Mail class="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>

    <!-- About -->
    <section v-if="profile.bio.length" class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
      <SectionHeading title="About" />
      <div class="space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        <p v-for="(paragraph, idx) in profile.bio" :key="idx">
          {{ paragraph }}
        </p>
      </div>
    </section>

    <!-- Experience -->
    <section id="experience" class="scroll-mt-20 border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
      <SectionHeading title="Experience" />
      <div class="space-y-4">
        <div
          v-for="exp in experiences"
          :key="`${exp.company}-${exp.period}`"
          class="rounded-xl border border-dashed border-neutral-300 p-4 dark:border-neutral-800"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {{ exp.role }}
              </h3>
              <p class="text-xs text-neutral-500 dark:text-neutral-400">
                {{ exp.company }}<span v-if="exp.location"> · {{ exp.location }}</span>
              </p>
            </div>
            <span class="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              {{ exp.period }}
            </span>
          </div>
          <p v-if="exp.description" class="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            {{ exp.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- Featured Projects -->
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

    <!-- Tech Stack -->
    <section class="border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
      <SectionHeading title="Tech Stack" />
      <TechStackMarquee :items="techStack" />
    </section>

    <!-- Featured Certifications -->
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
