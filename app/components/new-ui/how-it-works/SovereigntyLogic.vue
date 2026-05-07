<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const slides = [
  {
    title: 'Negotiation capacity',
    body: 'The ability to engage counterparties in high-stakes agreements from a position of informed self-interest, with the technical depth and institutional memory to hold terms across political cycles.',
    icon: '/new-ui-images/how-it-works/sovereignty-negotiation.svg',
  },
  {
    title: 'Execution Discipline',
    body: 'The translation of agreed policy into on-the-ground delivery, with governance systems sufficient to maintain quality, accountability, and adaptability.',
    icon: '/new-ui-images/how-it-works/sovereignty-execution.svg',
  },
  {
    title: 'Coalition Alignment',
    body: 'The ability to bring private sector, civil society, and institutional actors into coherent delivery arrangements without losing strategic control.',
    icon: '/new-ui-images/how-it-works/sovereignty-coalition.svg',
  },
]

const activeIndex = ref(0)
let autoRotate = null

function goToSlide(index) {
  activeIndex.value = (index + slides.length) % slides.length
}

function nextSlide() {
  goToSlide(activeIndex.value + 1)
}

function previousSlide() {
  goToSlide(activeIndex.value - 1)
}

function startRotation() {
  autoRotate = setInterval(() => {
    nextSlide()
  }, 5000)
}

onMounted(() => {
  startRotation()
})

onBeforeUnmount(() => {
  if (autoRotate) clearInterval(autoRotate)
})
</script>

<template>
  <section id="sovereignty-logic" class="bg-white px-4 py-20 font-['Montserrat'] md:px-8 md:py-24">
    <div class="mx-auto max-w-7xl">
      <h2 class="new-ui-section-title text-center tracking-[0.04em] text-black">
        The Sovereignty Logic
      </h2>

      <div class="mt-12 overflow-hidden rounded-[2.5rem] bg-[#CEB054] text-black shadow-[0_24px_90px_rgba(0,0,0,0.1)]">
        <div class="relative">
          <div class="pointer-events-none absolute inset-x-0 -top-16 h-28 rounded-[50%] bg-white md:-top-20 md:h-36" />
          <div class="pointer-events-none absolute inset-x-0 -bottom-16 h-28 rounded-[50%] bg-white md:-bottom-20 md:h-36" />

          <div class="relative grid min-h-[34rem] items-center gap-10 px-8 py-20 md:px-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:px-20">
            <div class="max-w-xl">
              <h3 class="new-ui-section-title normal-case leading-tight">
                {{ slides[activeIndex].title }}
              </h3>
              <p class="new-ui-body-lg mt-6 max-w-lg">
                {{ slides[activeIndex].body }}
              </p>

              <div class="mt-10 flex items-center gap-4">
                <button
                  type="button"
                  class="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/80 text-white transition hover:bg-white/10"
                  aria-label="Previous sovereignty logic slide"
                  @click="previousSlide"
                >
                  <span class="text-3xl leading-none">←</span>
                </button>
                <button
                  type="button"
                  class="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/80 text-white transition hover:bg-white/10"
                  aria-label="Next sovereignty logic slide"
                  @click="nextSlide"
                >
                  <span class="text-3xl leading-none">→</span>
                </button>
              </div>
            </div>

            <div class="mx-auto flex w-full max-w-[18rem] items-center justify-center">
              <img
                :src="slides[activeIndex].icon"
                :alt="`${slides[activeIndex].title} illustration`"
                class="w-full max-w-[18rem]"
              >
            </div>
          </div>
        </div>
      </div>

      <div class="mt-8 flex items-center justify-center gap-4">
        <button
          v-for="(slide, index) in slides"
          :key="slide.title"
          type="button"
          class="h-2.5 w-24 rounded-full transition"
          :class="index === activeIndex ? 'bg-[#C8A951]' : 'bg-[#D9D9D9]'"
          :aria-label="`Go to ${slide.title}`"
          @click="goToSlide(index)"
        />
      </div>
    </div>
  </section>
</template>
