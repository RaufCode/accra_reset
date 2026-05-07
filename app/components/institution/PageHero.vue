<script setup lang="ts">
import type { HeroContent } from '~/types/accra'

defineProps<{
  hero: HeroContent
  compact?: boolean
}>()
</script>

<template>
  <section
    class="relative overflow-hidden border-b border-white/8"
    :class="compact ? 'min-h-[24rem]' : 'min-h-[40rem] lg:min-h-[calc(100vh-5.5rem)]'"
  >
    <img
      :src="hero.image"
      :alt="hero.title"
      class="absolute inset-0 h-full w-full object-cover"
    >
    <div class="hero-image-mask" />

    <div
      class="page-shell-wide relative flex items-end py-16 lg:py-24"
      :style="{ minHeight: compact ? '24rem' : 'calc(100vh - 5.5rem)' }"
    >
      <div class="max-w-4xl space-y-7">
        <p v-if="hero.eyebrow" class="eyebrow">{{ hero.eyebrow }}</p>
        <h1 class="headline-display max-w-5xl">
          {{ hero.title }}
        </h1>
        <p class="max-w-3xl lede-copy">
          {{ hero.subtitle }}
        </p>
        <div
          v-if="hero.primaryCta || hero.secondaryCta"
          class="flex flex-col gap-4 pt-4 sm:flex-row"
        >
          <NuxtLink
            v-if="hero.primaryCta"
            :to="hero.primaryCta.to"
            class="btn-primary w-full sm:w-auto"
          >
            {{ hero.primaryCta.label }}
          </NuxtLink>
          <NuxtLink
            v-if="hero.secondaryCta"
            :to="hero.secondaryCta.to"
            class="btn-secondary w-full sm:w-auto"
          >
            {{ hero.secondaryCta.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
