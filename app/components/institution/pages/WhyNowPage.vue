<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

const { whyNowHero, whyNowSections } = useAccraContent()

const convergences = [
  { label: 'Fiscal stress', text: 'Aid commitments narrow as donor fiscal space contracts.' },
  { label: 'Institutional fracture', text: 'Multilateral coordination weakens as parallel architectures multiply.' },
  { label: 'Strategic pressure', text: 'Security logic now shapes health, minerals, data, and labour systems.' },
]

const activeSectionIndex = ref(0)
const isModalOpen = ref(false)

const openSection = (index: number) => {
  activeSectionIndex.value = index
  isModalOpen.value = true
}

const syncModalScrollLock = (locked: boolean) => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = locked ? 'hidden' : ''
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

watch(isModalOpen, (open) => {
  syncModalScrollLock(open)
})

onBeforeUnmount(() => {
  syncModalScrollLock(false)
})
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="whyNowHero" compact />

    <div class="page-frame">
      <section class="section-wrap">
        <div class="page-shell">
          <PageIntro
            label="Analytical Brief"
            title="The case for urgency is structural, not rhetorical."
          />

          <div class="mt-10">
            <p class="eyebrow">Convergence Diagram</p>
            <div class="relative mt-8">
              <div class="grid gap-4 md:grid-cols-3">
                <div
                  v-for="item in convergences"
                  :key="item.label"
                  class="rounded-[1rem] border border-ink-900/10 bg-paper-50 p-5"
                >
                  <p class="text-sm uppercase tracking-[0.16em] text-gold-500">{{ item.label }}</p>
                  <p class="mt-4 text-sm leading-7 text-ink-900/72">{{ item.text }}</p>
                </div>
              </div>
              <div class="my-6 gold-divider" />
              <div class="rounded-[1rem] border border-gold-500/28 bg-gold-500/10 p-5 text-center">
                <p class="font-display text-3xl text-ink-950">Structural Inflection</p>
                <p class="mt-3 text-sm leading-7 text-ink-900/72">
                  Incremental reform cannot resolve a system whose fiscal, institutional, and
                  strategic foundations are shifting at the same time.
                </p>
              </div>
            </div>
          </div>

          <div class="mt-8 paper-card p-7 md:p-8">
            <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div class="max-w-3xl">
                <h2 class="headline-card text-[clamp(1.7rem,2.6vw,2.35rem)]">Analytical Tracks</h2>
                <p class="mt-4 text-xs tracking-[0.04em] text-ink-900/68 xl:hidden">
                  Scroll right for more. Tap a card to view the full description.
                </p>
              </div>
            </div>

            <div
              class="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 xl:grid xl:overflow-visible xl:pb-0 xl:grid-cols-4"
              role="tablist"
              aria-label="Analytical tracks"
            >
              <button
                v-for="(section, index) in whyNowSections"
                :key="section.title"
                type="button"
                role="tab"
                :aria-selected="activeSectionIndex === index"
                :aria-controls="`why-now-track-${index}`"
                :class="[
                  'min-w-[18rem] snap-start rounded-[1.2rem] border p-5 text-left transition-all xl:min-w-0',
                  activeSectionIndex === index
                    ? 'border-gold-500/35 bg-gold-500/10 shadow-[0_12px_30px_rgba(200,169,81,0.12)] ring-1 ring-gold-500/20'
                    : 'border-ink-900/8 bg-paper-50 hover:border-gold-500/22 hover:bg-white-soft',
                ]"
                @click="openSection(index)"
              >
                <div class="flex items-start justify-between gap-4">
                  <p class="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                    Track {{ index + 1 }}
                  </p>
                  <span
                    class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/20 bg-gold-500/8 text-base text-ink-950"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
                <h3 class="mt-3 font-display text-2xl leading-tight text-ink-950">
                  {{ section.title }}
                </h3>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Teleport to="body">
        <Transition
          enter-active-class="transition-opacity duration-200 ease-out"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
          leave-active-class="transition-opacity duration-150 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div
            v-if="isModalOpen"
            class="fixed inset-0 z-[80] flex items-center justify-center px-4 py-6"
          >
            <button
              type="button"
              class="absolute inset-0 bg-ink-950/72 backdrop-blur-[3px]"
              aria-label="Close analytical brief"
              @click="isModalOpen = false"
            />

            <div class="relative z-10 max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[0.45rem] border border-white/10 bg-paper-50 shadow-[0_28px_90px_rgba(0,0,0,0.28)]">
              <div class="flex items-start justify-between gap-6 border-b border-ink-900/8 px-6 py-5 md:px-8">
                <div class="max-w-3xl">
                  <h2 class="headline-card text-[clamp(1.8rem,2.8vw,2.6rem)]">
                    {{ whyNowSections[activeSectionIndex].title }}
                  </h2>
                </div>
                <button
                  type="button"
                  class="inline-flex h-11 w-11 items-center justify-center rounded-[0.35rem] border border-ink-900/10 bg-white text-ink-950"
                  aria-label="Close analytical brief"
                  @click="isModalOpen = false"
                >
                  <span class="text-xl leading-none">×</span>
                </button>
              </div>

              <div class="max-h-[calc(90vh-8rem)] overflow-y-auto px-6 py-6 md:px-8 md:py-8">
                <div class="space-y-5 body-copy-dark">
                  <p v-for="paragraph in whyNowSections[activeSectionIndex].body" :key="paragraph">
                    {{ paragraph }}
                  </p>
                </div>

                <div class="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink-900/8 pt-6">
                  <button
                    v-for="(section, index) in whyNowSections"
                    :key="section.title"
                    type="button"
                    :class="[
                      'inline-flex items-center border-b pb-1 text-sm font-semibold uppercase tracking-[0.14em]',
                      activeSectionIndex === index
                        ? 'border-gold-500 text-ink-950'
                        : 'border-transparent text-ink-900/66 hover:border-gold-500/35 hover:text-ink-950',
                    ]"
                    @click="activeSectionIndex = index"
                  >
                    {{ section.title }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>

    <SiteFooter />
  </div>
</template>
