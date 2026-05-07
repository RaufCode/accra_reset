<script setup lang="ts">
import resetLogo from '~/assets/Asset4.svg'

const { navigation, footerDocuments } = useAccraContent()
</script>

<template>
  <footer class="surface-rule mt-24 bg-ink-950/94">
    <div class="page-shell-wide py-16">
      <div class="grid gap-10 lg:grid-cols-[1.35fr_0.9fr_1fr]">
        <section class="space-y-5">
          <div class="flex items-center">
            <img
              :src="resetLogo"
              alt="Accra Reset logo"
              class="h-12 w-auto object-contain md:h-14"
            >
          </div>
          <p class="max-w-2xl body-copy">
            Accra, Republic of Ghana. A Head-of-State-led initiative to rebuild global development
            cooperation around practical sovereignty, execution capacity, and shared prosperity.
          </p>
        </section>

        <section class="space-y-4">
          <p class="eyebrow">Navigation</p>
          <ul class="grid gap-3">
            <li v-for="item in navigation" :key="item.to">
              <NuxtLink class="text-sm text-paper-50/72 hover:text-paper-50" :to="item.to">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </section>

        <section class="space-y-4">
          <p class="eyebrow">Documents & Contact</p>
          <ul class="grid gap-3">
            <li v-for="item in footerDocuments" :key="item.label" class="text-sm text-paper-50/72">
              <NuxtLink v-if="item.to" :to="item.to" class="hover:text-paper-50">
                {{ item.label }}
              </NuxtLink>
              <span v-else>{{ item.label }}</span>
            </li>
            <li>
              <a class="text-sm text-paper-50/72 hover:text-paper-50" href="mailto:chancery@accrareset.org">
                Contact the Chancery: chancery@accrareset.org
              </a>
            </li>
            <li class="text-sm text-paper-50/72">Social: @AccraReset on X / LinkedIn / YouTube</li>
          </ul>
        </section>
      </div>

      <div class="gold-divider my-10" />

      <div class="flex flex-col gap-3 text-sm text-paper-50/55 md:flex-row md:items-center md:justify-between">
        <p>© 2026 The Chancery of the Accra Reset. Hosted by the Republic of Ghana.</p>
        <div class="flex gap-5">
          <span>Privacy</span>
          <span>Accessibility</span>
        </div>
      </div>
    </div>
  </footer>
</template>
