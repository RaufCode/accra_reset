<script setup lang="ts">
defineProps<{
  label?: string
  title: string
  body?: string
  dark?: boolean
}>()
</script>

<template>
  <div class="max-w-4xl space-y-5">
    <p v-if="label" class="eyebrow">{{ label }}</p>
    <h2 :class="dark ? 'headline-display text-[clamp(2rem,4vw,3.2rem)]' : 'headline-section'">
      {{ title }}
    </h2>
    <p v-if="body" :class="dark ? 'lede-copy' : 'lede-copy-dark'">
      {{ body }}
    </p>
  </div>
</template>
