<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const { whatWeAreBuildingHero, prosperitySpheres, enablers } = useAccraContent()

const activeSphereIndex = ref(0)
const isSphereModalOpen = ref(false)

const activeSphere = computed(() => prosperitySpheres[activeSphereIndex.value] ?? prosperitySpheres[0])

const openSphere = (index: number) => {
  activeSphereIndex.value = index
  isSphereModalOpen.value = true
}

const syncModalScrollLock = (locked: boolean) => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = locked ? 'hidden' : ''
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

watch(isSphereModalOpen, (open) => {
  syncModalScrollLock(open)
})

onBeforeUnmount(() => {
  syncModalScrollLock(false)
})
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="whatWeAreBuildingHero" compact />

    <div class="page-frame">
      <section class="section-wrap">
        <div class="page-shell-wide">
          <div class="space-y-8">
            <PageIntro
              title="Sovereign Prosperity Spheres"
            />

            <div class="overflow-hidden rounded-[1.5rem] border border-white/8 bg-ink-950/94 p-5 md:p-7 lg:p-9">
              <img
                src="/new-ui-images/map.svg"
                alt="Map illustration for Sovereign Prosperity Spheres"
                class="mx-auto h-auto max-h-[24rem] w-full object-contain md:max-h-[28rem] lg:max-h-[32rem]"
              >
            </div>

            <div class="flex flex-wrap gap-3 md:gap-4" role="tablist" aria-label="Prosperity spheres">
              <button
                v-for="(sphere, index) in prosperitySpheres"
                :key="sphere.name"
                type="button"
                role="tab"
                :aria-selected="activeSphereIndex === index"
                :class="[
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-all md:px-5',
                  activeSphereIndex === index
                    ? 'border-gold-500/35 bg-ink-950 text-paper-50'
                    : 'border-ink-900/10 bg-paper-50 text-ink-950 hover:border-gold-500/22 hover:bg-white-soft',
                ]"
                @click="openSphere(index)"
              >
                <span class="truncate">{{ sphere.name }}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="section-wrap bg-paper-50/84">
        <div class="page-shell-wide">
          <PageIntro
            title="Flagship Enablers"
          />
          <div class="mt-10 grid gap-6 xl:grid-cols-2">
            <article
              v-for="item in enablers"
              :key="item.title"
              class="briefing-card h-full"
            >
              <div class="briefing-grid h-full">
                <div class="briefing-rail">
                  <div class="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/25 bg-gold-500/10 text-gold-500">
                    <IconGlyph :name="item.icon" />
                  </div>
                  <h3 class="mt-6 headline-card">{{ item.title }}</h3>
                </div>
                <div class="briefing-body flex h-full flex-col">
                  <div class="briefing-scroll grow">
                    <p class="body-copy-dark">{{ item.summary }}</p>
                  </div>
                  <NuxtLink :to="item.to" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink-900 hover:text-gold-500">
                    Learn more
                    <span aria-hidden="true">→</span>
                  </NuxtLink>
                </div>
              </div>
            </article>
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
            v-if="isSphereModalOpen && activeSphere"
            class="fixed inset-0 z-[80] flex items-center justify-center px-4 py-6"
          >
            <button
              type="button"
              class="absolute inset-0 bg-ink-950/72 backdrop-blur-[3px]"
              aria-label="Close prosperity sphere brief"
              @click="isSphereModalOpen = false"
            />

            <div class="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[0.45rem] border border-white/10 bg-paper-50 shadow-[0_28px_90px_rgba(0,0,0,0.28)]">
              <div class="flex items-start justify-between gap-6 border-b border-ink-900/8 px-6 py-5 md:px-8">
                <div class="max-w-3xl">
                  <h2 class="headline-card text-[clamp(1.8rem,2.8vw,2.6rem)]">
                    {{ activeSphere.name }}
                  </h2>
                </div>
                <button
                  type="button"
                  class="inline-flex h-11 w-11 items-center justify-center rounded-[0.35rem] border border-ink-900/10 bg-white text-ink-950"
                  aria-label="Close prosperity sphere brief"
                  @click="isSphereModalOpen = false"
                >
                  <span class="text-xl leading-none">×</span>
                </button>
              </div>

              <div class="max-h-[calc(90vh-8rem)] overflow-y-auto px-6 py-6 md:px-8 md:py-8">
                <div class="space-y-4 body-copy-dark">
                  <p class="text-sm leading-7 text-ink-900/76">{{ activeSphere.anchor }}</p>
                  <p class="text-sm leading-7 text-ink-900/70">{{ activeSphere.champion }}</p>
                </div>
                <div class="mt-6 space-y-4 body-copy-dark">
                  <p v-for="paragraph in activeSphere.summary" :key="paragraph">
                    {{ paragraph }}
                  </p>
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
