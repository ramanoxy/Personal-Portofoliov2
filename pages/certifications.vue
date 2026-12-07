<script setup lang="ts">
import { ref } from 'vue'
import UiIcon from '~/components/UiIcon.vue'
import CertificationCard from '~/components/CertificationCard.vue'
import LightboxModal from '~/components/LightboxModal.vue'
import { getPortfolioContent, type CertificationItem } from '~/utils/content'

const { certifications } = getPortfolioContent()
const activeCert = ref<CertificationItem | null>(null)
</script>

<template>
  <div class="space-y-8">
    <div>
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-[#0ea5e9] dark:text-neutral-400"
      >
        <UiIcon name="arrow-left" icon-class="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </NuxtLink>

      <h1 class="mt-4 text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
        Certifications
      </h1>
      <p class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Verified technical credentials and specializations. Click any certificate to inspect.
      </p>
    </div>

    <div v-if="certifications.length" class="grid gap-4 sm:grid-cols-2">
      <CertificationCard
        v-for="cert in certifications"
        :key="cert.title"
        :certification="cert"
        @open="activeCert = $event"
      />
    </div>
    <p v-else class="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500 dark:border-neutral-800">
      No certifications added yet.
    </p>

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
