<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { governanceSlides } from './governanceData'

const activeIndex = ref(0)
let autoRotate = null

function goTo(index) {
  activeIndex.value = (index + governanceSlides.length) % governanceSlides.length
}

function next() {
  goTo(activeIndex.value + 1)
  startRotation()
}

function previous() {
  goTo(activeIndex.value - 1)
  startRotation()
}

function stopRotation() {
  if (autoRotate) {
    clearInterval(autoRotate)
    autoRotate = null
  }
}

function startRotation() {
  stopRotation()
  autoRotate = setInterval(() => {
    goTo(activeIndex.value + 1)
  }, 5000)
}

onMounted(() => {
  startRotation()
})

onBeforeUnmount(() => {
  stopRotation()
})
</script>

<template>
  <section class="overflow-hidden bg-[#10285A] px-4 py-20 font-['Montserrat'] text-white md:px-8 md:py-24">
    <div class="mx-auto max-w-7xl">
      <div class="mb-8">
        <div class="text-center">
          <h2 class="new-ui-section-title mt-3 tracking-[0.04em]">
            Governance Architecture
          </h2>
        </div>
      </div>

      <div class="relative overflow-hidden rounded-[1.75rem] shadow-[0_26px_70px_rgba(5,11,29,0.35)] md:rounded-[2rem]">
        <div
          class="flex transition-transform duration-500 ease-out"
          :style="{ transform: `translateX(-${activeIndex * 100}%)` }"
        >
          <article
            v-for="slide in governanceSlides"
            :key="slide.title"
            class="min-w-full px-1"
          >
            <div class="flex rounded-[1.75rem] bg-[#16356F] px-4 py-5 shadow-[0_18px_50px_rgba(5,11,29,0.28)] sm:px-5 sm:py-6 md:min-h-[26rem] md:rounded-[2rem] md:px-8 md:py-8 lg:min-h-[28rem] lg:px-10 lg:py-10">
                <div class="flex w-full flex-col">
                <h3 class="mt-3 text-lg font-semibold uppercase leading-tight text-[#F3E3AB] sm:text-xl md:mt-5 md:text-[1.85rem]">
                  {{ slide.title }}
                </h3>

                <div class="space-y-4 text-sm leading-relaxed text-white/82 sm:text-base md:space-y-6 md:text-lg">
                  <p
                    v-for="paragraph in slide.body"
                    :key="paragraph"
                    class="mt-4 max-w-4xl md:mt-6"
                  >
                    {{ paragraph }}
                  </p>
                </div>
                </div>
            </div>
          </article>
        </div>

        <button
          type="button"
          class="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A951]/70 bg-[#10285A]/92 transition hover:bg-[#0D1B3E] md:left-4 md:h-12 md:w-12"
          aria-label="Previous governance section"
          @click="previous"
        >
          <span class="text-2xl leading-none text-[#C8A951] md:text-3xl">←</span>
        </button>

        <button
          type="button"
          class="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A951]/70 bg-[#10285A]/92 transition hover:bg-[#0D1B3E] md:right-4 md:h-12 md:w-12"
          aria-label="Next governance section"
          @click="next"
        >
          <span class="text-2xl leading-none text-[#C8A951] md:text-3xl">→</span>
        </button>
      </div>

      <div class="mt-6 flex items-center justify-center gap-3">
        <button
          v-for="(slide, dotIndex) in governanceSlides"
          :key="`${slide.title}-dot`"
          type="button"
          class="block h-1.5 rounded-full transition-all duration-300"
          :class="dotIndex === activeIndex ? 'w-12 bg-[#C8A951]' : 'w-4 bg-white/25'"
          :aria-label="`Go to ${slide.title}`"
          @click="goTo(dotIndex)"
        />
      </div>
    </div>
  </section>
</template>
