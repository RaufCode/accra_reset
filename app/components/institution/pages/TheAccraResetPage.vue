<script setup lang="ts">
const {
  accraResetHero,
  accraOrigins,
  tripleDependencyExtended,
  differentiators,
  benchmarkCards,
  theoryOfChange,
} = useAccraContent()
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="accraResetHero" compact />

    <div class="page-frame">
      <section class="section-wrap">
        <div class="page-shell">
          <PageIntro :label="accraOrigins.label" :title="accraOrigins.title" />
          <div class="mt-8 max-w-4xl space-y-5 body-copy-dark">
            <p v-for="paragraph in accraOrigins.body" :key="paragraph">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </section>

      <section class="section-wrap dark-mesh">
        <div class="page-shell-wide">
          <PageIntro dark title="The Triple Dependency Diagnosis" />
          <div class="mt-10 grid gap-6 xl:grid-cols-3">
            <article
              v-for="item in tripleDependencyExtended"
              :key="item.title"
              class="briefing-card-dark h-full"
            >
              <div class="flex h-full flex-col p-8">
                <p class="font-mono text-sm uppercase tracking-[0.2em] text-gold-400">
                  {{ item.icon }}
                </p>
                <h2 class="mt-5 font-display text-3xl text-paper-50">{{ item.title }}</h2>
                <p class="mt-5 body-copy">{{ item.summary }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-wrap">
        <div class="page-shell">
          <div class="grid gap-10 lg:grid-cols-[1fr_0.84fr]">
            <div>
              <PageIntro
                :label="differentiators.label"
                :title="differentiators.title"
              />
              <div class="mt-8 space-y-5 body-copy-dark">
                <p v-for="paragraph in differentiators.body" :key="paragraph">
                  {{ paragraph }}
                </p>
              </div>
            </div>
            <div class="outline-card p-8">
              <p class="eyebrow">Four Meta-Benchmarks</p>
              <div class="mt-6 grid gap-4">
                <div
                  v-for="benchmark in benchmarkCards"
                  :key="benchmark"
                  class="rounded-[1.1rem] border border-gold-500/18 bg-paper-50 px-5 py-4"
                >
                  <p class="font-display text-2xl text-ink-950">{{ benchmark }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-wrap bg-ink-950">
        <div class="page-shell">
          <div class="institution-card overflow-hidden p-8 md:p-12">
            <p class="eyebrow">The Theory of Change</p>
            <p class="quote-mark mt-5">“</p>
            <blockquote class="max-w-5xl font-display text-4xl leading-tight text-paper-50">
              {{ theoryOfChange.quote }}
            </blockquote>
            <p class="mt-6 text-sm uppercase tracking-[0.16em] text-gold-400">
              {{ theoryOfChange.attribution }}
            </p>
            <div class="gold-divider my-8" />
            <div class="max-w-4xl space-y-5 body-copy">
              <p>
                The theory of change rests on four conditions being met simultaneously: private
                sector engagement at scale, a whole-of-government orientation, a pivot from
                aspirational communiques to workable business models, and a redesign of global
                financial and governance architecture to reflect the realities of a multipolar world.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <SiteFooter />
  </div>
</template>
