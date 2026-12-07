<script setup lang="ts">
import { computed } from 'vue'
import { Motion } from 'motion-v'
import { AnimateIcon } from '@animate-ui/vue/icons'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  ExternalLink,
  X,
  Maximize2,
  BadgeCheck,
  Code2
} from 'lucide-vue-next'

export type UiIconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'chevron-right'
  | 'chevron-down'
  | 'sun'
  | 'moon'
  | 'mail'
  | 'message-circle'
  | 'github'
  | 'linkedin'
  | 'external-link'
  | 'x'
  | 'maximize-2'
  | 'badge-check'
  | 'code-2'

const props = defineProps<{
  name: UiIconName
  iconClass?: string
}>()

const iconMap = {
  'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  'chevron-right': ChevronRight,
  'chevron-down': ChevronDown,
  sun: Sun,
  moon: Moon,
  mail: Mail,
  'message-circle': MessageCircle,
  github: Github,
  linkedin: Linkedin,
  'external-link': ExternalLink,
  x: X,
  'maximize-2': Maximize2,
  'badge-check': BadgeCheck,
  'code-2': Code2
} as const

const hoverPreset = computed(() => {
  switch (props.name) {
    case 'arrow-right':
    case 'chevron-right':
      return { x: 2 }
    case 'arrow-left':
      return { x: -2 }
    case 'arrow-up':
      return { y: -2 }
    case 'arrow-up-right':
    case 'external-link':
      return { x: 1.5, y: -1.5 }
    case 'sun':
    case 'moon':
      return { rotate: 18, scale: 1.08 }
    case 'x':
      return { rotate: 90, scale: 1.06 }
    default:
      return { scale: 1.1 }
  }
})
</script>

<template>
  <AnimateIcon animate-on-hover="default" as-child>
    <Motion
      as="span"
      class="inline-flex shrink-0 items-center justify-center"
      :while-hover="hoverPreset"
      :while-tap="{ scale: 0.92 }"
      :transition="{ type: 'spring', stiffness: 380, damping: 20 }"
    >
      <component :is="iconMap[name]" :class="iconClass" />
    </Motion>
  </AnimateIcon>
</template>
