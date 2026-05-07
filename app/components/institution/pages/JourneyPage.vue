<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const { journeyHero, journeyTimeline, upcomingMilestones } = useAccraContent()

const activeSlide = ref(0)
const isPaused = ref(false)

let autoplayHandle: ReturnType<typeof setInterval> | null = null

const currentJourneyItem = computed(() => journeyTimeline[activeSlide.value] ?? journeyTimeline[0])

const goToSlide = (index: number) => {
  const total = journeyTimeline.length
  if (!total) {
    return
  }

  if (index < 0) {
    activeSlide.value = total - 1
    return
  }

  if (index >= total) {
    activeSlide.value = 0
    return
  }

  activeSlide.value = index
}

const startAutoplay = () => {
  if (!import.meta.client || autoplayHandle || journeyTimeline.length < 2) {
    return
  }

  autoplayHandle = setInterval(() => {
    if (!isPaused.value) {
      goToSlide(activeSlide.value + 1)
    }
  }, 5200)
}

const stopAutoplay = () => {
  if (autoplayHandle) {
    clearInterval(autoplayHandle)
    autoplayHandle = null
  }
}

onMounted(() => {
  startAutoplay()
})

onBeforeUnmount(() => {
  stopAutoplay()
})
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <PageHero :hero="journeyHero" compact />

    <div class="page-frame">
      <section class="section-wrap">
        <div class="page-shell-wide">
          <PageIntro
            title="Timeline"
          />

          <div
            class="mt-10 journey-carousel-shell"
            @mouseenter="isPaused = true"
            @mouseleave="isPaused = false"
          >
            <article v-if="currentJourneyItem" class="journey-carousel-card">
              <div class="journey-carousel-copy">
                <p class="soft-kicker">{{ currentJourneyItem.date }} · {{ currentJourneyItem.location }}</p>
                <h2 class="mt-4 headline-section text-[clamp(2rem,3vw,2.8rem)]">
                  {{ currentJourneyItem.title }}
                </h2>

                <div class="mt-6 space-y-4 body-copy-dark">
                  <p>{{ currentJourneyItem.summary }}</p>
                  <p v-if="currentJourneyItem.significance">{{ currentJourneyItem.significance }}</p>
                  <p v-if="currentJourneyItem.participants">{{ currentJourneyItem.participants }}</p>
                </div>

                <div class="mt-8 flex items-center gap-3">
                  <button
                    type="button"
                    class="journey-carousel-button"
                    aria-label="Previous journey event"
                    @click="goToSlide(activeSlide - 1)"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    class="journey-carousel-button"
                    aria-label="Next journey event"
                    @click="goToSlide(activeSlide + 1)"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div class="journey-carousel-visual">
                <img
                  v-if="currentJourneyItem.image"
                  :src="currentJourneyItem.image"
                  :alt="currentJourneyItem.title"
                  class="journey-carousel-photo"
                >
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-wrap bg-paper-50/84">
        <div class="page-shell">
          <PageIntro
            title="What Comes Next"
          />
          <div class="mt-10 grid gap-6 lg:grid-cols-3">
            <article
              v-for="item in upcomingMilestones"
              :key="item.title"
              class="paper-card p-8"
            >
              <p class="text-sm uppercase tracking-[0.16em] text-gold-500">{{ item.timing }}</p>
              <h3 class="mt-4 headline-card">{{ item.title }}</h3>
              <p class="mt-4 body-copy-dark">{{ item.summary }}</p>
            </article>
          </div>
        </div>
      </section>
    </div>

    <SiteFooter />
  </div>
</template>
