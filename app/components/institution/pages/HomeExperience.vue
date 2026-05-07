<script setup lang="ts">
const {
  homepageHero,
  diagnosisItems,
  welcomeQuote,
  resetAgenda,
  homepageJourney,
} = useAccraContent()
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="homepageHero" />

    <section class="dark-mesh border-b border-white/8">
      <div class="page-shell-wide py-10">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <PageIntro
            dark
            title="The Three Burdens the Reset Addresses"
          />
        </div>
        <div class="mt-10 grid gap-5 lg:grid-cols-3">
          <article
            v-for="item in diagnosisItems"
            :key="item.title"
            class="institution-card p-7"
          >
            <div class="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/25 bg-gold-500/10 text-gold-400">
              <IconGlyph :name="item.icon" />
            </div>
            <h2 class="mt-6 font-display text-3xl text-paper-50">{{ item.title }}</h2>
            <p class="mt-4 body-copy">{{ item.summary }}</p>
          </article>
        </div>
      </div>
    </section>

    <div class="page-frame">
      <section class="section-wrap">
        <div class="page-shell">
          <div class="grid gap-8 lg:grid-cols-[1.1fr_0.72fr] lg:items-start">
            <div class="space-y-6">
              <p class="eyebrow">What Is the Accra Reset?</p>
              <h2 class="headline-section">
                An initiative anchored in Accra, built for geopolitical seriousness.
              </h2>
              <div class="space-y-5 body-copy-dark">
                <p>
                  The Accra Reset grew from a conviction that global development has been asking
                  the wrong question. Not how much aid can be mobilised, but how countries can be
                  equipped to act on their own terms.
                </p>
                <p>
                  It began in 2025 as Africa’s health sovereignty push, convened by President John
                  Dramani Mahama of Ghana. It matured into a comprehensive political and economic
                  doctrine at the 80th United Nations General Assembly and has since evolved into a
                  platform for institutional reform, cross-border delivery coalitions, and
                  investment-anchored transformation.
                </p>
                <p>It is anchored in Accra. Its ambition is genuinely global.</p>
              </div>
            </div>

            <aside class="paper-card p-8 md:p-10">
              <p class="quote-mark">“</p>
              <blockquote class="mt-4 font-display text-3xl leading-tight text-ink-950">
                {{ welcomeQuote.quote }}
              </blockquote>
              <p class="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-gold-500">
                {{ welcomeQuote.attribution }}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section class="section-wrap bg-paper-50/84">
        <div class="page-shell">
          <PageIntro title="The Reset Agenda" />
          <div class="mt-10 grid gap-6 xl:grid-cols-4">
            <article
              v-for="item in resetAgenda"
              :key="item.title"
              class="paper-card flex h-full flex-col p-7"
            >
              <div class="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/25 bg-gold-500/10 text-gold-500">
                <IconGlyph :name="item.icon" />
              </div>
              <h3 class="mt-6 headline-card">{{ item.title }}</h3>
              <p class="mt-4 grow body-copy-dark">{{ item.summary }}</p>
              <NuxtLink :to="item.to" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink-900 hover:text-gold-500">
                Learn more
                <span aria-hidden="true">→</span>
              </NuxtLink>
            </article>
          </div>
        </div>
      </section>

      <section class="section-wrap">
        <div class="page-shell">
          <PageIntro title="The Journey" />

          <div class="mt-10 grid gap-5 xl:grid-cols-4">
            <article
              v-for="(node, index) in homepageJourney"
              :key="`${node.date}-${node.location}`"
              class="paper-card relative p-7"
            >
              <div class="absolute left-7 top-7 h-3 w-3 rounded-full bg-gold-500" />
              <p class="pl-7 text-sm uppercase tracking-[0.16em] text-gold-500">
                {{ node.date }}
              </p>
              <p class="mt-4 soft-kicker">{{ node.location }}</p>
              <h3 class="mt-3 headline-card">{{ node.title }}</h3>
              <p class="mt-4 body-copy-dark">{{ node.summary }}</p>
              <div
                v-if="index !== homepageJourney.length - 1"
                class="mt-6 hidden h-px w-full bg-gradient-to-r from-gold-500/50 to-transparent xl:block"
              />
            </article>
          </div>

          <div class="mt-8">
            <NuxtLink to="/the-journey" class="btn-primary">See Full Journey</NuxtLink>
          </div>
        </div>
      </section>

      <section class="section-wrap-tight bg-paper-50/84">
        <div class="page-shell">
          <div>
            <p class="eyebrow">Strategic Affiliates</p>
            <img
              src="/svg/main-patner.svg"
              alt="Strategic partners"
              class="mt-6 w-full object-contain"
            >
          </div>
        </div>
      </section>
    </div>

    <SiteFooter />
  </div>
</template>
