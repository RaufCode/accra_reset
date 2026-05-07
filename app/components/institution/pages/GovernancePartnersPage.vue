<script setup lang="ts">
import { computed } from 'vue'

const { governanceHero, guardians, presidents } = useAccraContent()

const guardiansMarquee = computed(() => [...guardians, ...guardians])
const presidentsMarquee = computed(() => [...presidents, ...presidents])
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="governanceHero" compact />

    <div class="page-frame">
      <section class="section-wrap dark-mesh">
        <div class="page-shell-wide">
          <PageIntro
            dark
            title="Presidential and Guardian Cycle"
          />

          <div class="mt-10 space-y-8">
            <div class="space-y-4">
              <p class="eyebrow">Presidential Council</p>
              <div class="marquee-shell">
                <div class="marquee-track [animation-direction:reverse]">
                  <article
                    v-for="(president, index) in presidentsMarquee"
                    :key="`${president.name}-${index}`"
                    class="portrait-card marquee-card"
                  >
                    <div class="portrait-frame">
                      <img
                        v-if="president.image"
                        :src="president.image"
                        :alt="president.name"
                        class="portrait-image"
                      >
                    </div>
                    <div class="portrait-content">
                      <h3 class="portrait-name">
                        {{ president.name }}
                      </h3>
                      <p class="portrait-role">{{ president.role }}</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <p class="eyebrow">Guardians’ Circle</p>
              <div class="marquee-shell">
                <div class="marquee-track">
                  <article
                    v-for="(guardian, index) in guardiansMarquee"
                    :key="`${guardian.name}-${index}`"
                    class="portrait-card marquee-card"
                  >
                    <div class="portrait-frame">
                      <img
                        v-if="guardian.image"
                        :src="guardian.image"
                        :alt="guardian.name"
                        class="portrait-image"
                      >
                    </div>
                    <div class="portrait-content">
                      <h3 class="portrait-name">
                        {{ guardian.name }}
                      </h3>
                      <p class="portrait-role">{{ guardian.role }}</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-wrap bg-paper-50/84">
        <div class="page-shell">
          <PageIntro
            title="Anchor Partnerships"
          />
          <div class="mt-10">
            <img
              src="/svg/main-patner.svg"
              alt="Anchor partnerships"
              class="w-full object-contain"
            >
          </div>
        </div>
      </section>
    </div>

    <SiteFooter />
  </div>
</template>
