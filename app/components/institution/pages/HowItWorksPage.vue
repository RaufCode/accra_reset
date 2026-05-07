<script setup lang="ts">
const {
  howItWorksHero,
  sovereigntyLogicDimensions,
  programmaticBuckets,
} = useAccraContent()
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="howItWorksHero" compact />

    <div class="page-frame">
      <section class="section-wrap">
        <div class="page-shell-wide">
          <PageIntro title="The Sovereignty Logic" />
          <div class="mt-10 grid gap-6 xl:grid-cols-3">
            <article
              v-for="item in sovereigntyLogicDimensions"
              :key="item.title"
              class="briefing-card h-full"
            >
              <div class="flex h-full flex-col p-8">
                <div class="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/25 bg-gold-500/10 text-gold-500">
                  <IconGlyph :name="item.icon" />
                </div>
                <h2 class="mt-6 headline-card">{{ item.title }}</h2>
                <p class="mt-5 body-copy-dark">{{ item.summary }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-wrap dark-mesh">
        <div class="page-shell-wide">
          <PageIntro
            dark
            title="Programmatic Architecture"
          />
          <div class="mt-10 grid gap-6 xl:grid-cols-2">
            <article
              v-for="bucket in programmaticBuckets"
              :key="bucket.title"
              class="briefing-card-dark"
            >
              <div class="briefing-grid">
                <div class="briefing-rail-dark">
                  <p class="eyebrow">Operating Bucket</p>
                  <h2 class="mt-4 font-display text-3xl text-paper-50">{{ bucket.title }}</h2>
                </div>
                <div class="briefing-body-dark">
                  <div class="briefing-scroll">
                    <p class="body-copy">{{ bucket.text }}</p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-wrap">
        <div class="page-shell">
          <div class="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div class="outline-card p-8">
              <p class="eyebrow">Health as the Vanguard Sector</p>
              <h2 class="mt-4 headline-card text-[clamp(1.7rem,2.6vw,2.4rem)]">
                The first proving ground is where dependency has been most exposed.
              </h2>
            </div>
            <div class="space-y-5 body-copy-dark">
              <p>
                The Accra Reset designates health as its vanguard sector: the laboratory in which
                sovereign models are first proved before being exported to other domains. The
                choice is deliberate. Health is strategically critical, heavily donor-dependent,
                and governed through frameworks the affected countries had limited hand in shaping.
              </p>
              <p>
                The High-Level Panel on Reform of the Global Health Architecture and Governance
                serves as the political instrument for this work. Its mandate covers governance
                redesign, financing alignment, and peer-learning platforms, with the explicit aim
                of establishing models that can be replicated in trade, digital infrastructure, and
                critical minerals governance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <SiteFooter />
  </div>
</template>
