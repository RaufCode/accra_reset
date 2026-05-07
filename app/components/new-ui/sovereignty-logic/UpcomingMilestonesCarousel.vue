<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { milestoneSlides } from './journeyData.js'

const activeIndex = ref(0)
let autoRotate = null

function goTo(index) {
  activeIndex.value = (index + milestoneSlides.length) % milestoneSlides.length
}

function next() {
  goTo(activeIndex.value + 1)
  restartRotation()
}

function previous() {
  goTo(activeIndex.value - 1)
  restartRotation()
}

function startRotation() {
  stopRotation()
  autoRotate = setInterval(() => {
    goTo(activeIndex.value + 1)
  }, 5000)
}

function stopRotation() {
  if (autoRotate) {
    clearInterval(autoRotate)
    autoRotate = null
  }
}

function restartRotation() {
  startRotation()
}

onMounted(startRotation)

onBeforeUnmount(() => {
  stopRotation()
})
</script>

<template>
  <section class="bg-white px-4 py-20 font-['Montserrat'] text-black md:px-8 md:py-24">
    <div class="mx-auto max-w-7xl">
      <h2 class="new-ui-section-title text-center tracking-[0.04em]">
        Upcoming Milestones
      </h2>

      <div class="relative mt-14 px-0 sm:px-12 md:px-16">
        <div class="overflow-hidden rounded-[2.25rem] md:rounded-[2.75rem]">
        <div
          class="flex transition-transform duration-500 ease-out"
          :style="{ transform: `translateX(-${activeIndex * 100}%)` }"
        >
          <article
            v-for="slide in milestoneSlides"
            :key="slide.id"
            class="min-w-full px-1.5 md:px-2"
          >
            <div class="relative overflow-hidden rounded-[2.25rem] bg-white md:rounded-[2.75rem]">
              <div class="absolute inset-x-0 bottom-2 top-4 bg-[#C8A951] milestone-wave md:bottom-4 md:top-6" />
              <div class="relative grid min-h-[31rem] items-center gap-8 px-4 py-8 sm:min-h-[36rem] sm:gap-10 sm:px-6 sm:py-10 md:min-h-[41rem] md:px-10 lg:grid-cols-[1fr_420px] lg:px-16">
                <div class="order-2 hidden items-center justify-center md:flex lg:order-1">
                  <div class="flex h-28 w-28 sm:h-[12.5rem] sm:w-[12.5rem] md:h-[16rem] md:w-[16rem] lg:h-[18rem] lg:w-[18rem] items-center justify-center rounded-full border border-white/15">
                    <svg
                      v-if="slide.icon === 'globe'"
                      viewBox="0 0 160 160"
                      class="h-14 w-14 text-white sm:h-24 sm:w-24 md:h-40 md:w-40 lg:h-56 lg:w-56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="80" cy="80" r="44" stroke="currentColor" stroke-width="6" />
                      <path d="M80 36C61 53 61 107 80 124C99 107 99 53 80 36Z" stroke="currentColor" stroke-width="6" />
                      <path d="M39 80H121" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
                      <path d="M48 58C58 64 71 67 80 67C89 67 102 64 112 58" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
                      <path d="M48 102C58 96 71 93 80 93C89 93 102 96 112 102" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
                      <path d="M118 28L132 42M132 42L124 22M132 42L112 46" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>

                    <svg
                      v-else-if="slide.icon === 'execution'"
                      viewBox="0 0 160 160"
                      class="h-14 w-14 text-white sm:h-24 sm:w-24 md:h-40 md:w-40 lg:h-56 lg:w-56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="80" cy="80" r="18" stroke="currentColor" stroke-width="6" />
                      <circle cx="80" cy="80" r="48" stroke="currentColor" stroke-width="6" />
                      <path d="M80 18V42M80 118V142M18 80H42M118 80H142M35 35L52 52M108 108L125 125M35 125L52 108M108 52L125 35" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
                      <path d="M80 58V82L94 96" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>

                    <svg
                      v-else
                      viewBox="0 0 160 160"
                      class="h-14 w-14 text-white sm:h-24 sm:w-24 md:h-40 md:w-40 lg:h-56 lg:w-56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M80 20L122 44V92L80 116L38 92V44L80 20Z" stroke="currentColor" stroke-width="6" />
                      <path d="M80 20V68M122 44L80 68L38 44M80 68V116" stroke="currentColor" stroke-width="6" stroke-linejoin="round" />
                      <circle cx="80" cy="68" r="10" fill="currentColor" />
                    </svg>
                  </div>
                </div>

                <div class="order-1 max-w-[26rem] lg:order-2">
                  <h3 class="new-ui-section-title leading-tight">
                    {{ slide.title }}
                  </h3>
                  <p class="new-ui-lead mt-5 font-medium sm:mt-6">
                    {{ slide.body }}
                  </p>
                </div>

              </div>

            </div>
          </article>
        </div>
        </div>

      </div>

      <div class="mt-8 flex items-center justify-center gap-3 md:mt-10 md:gap-4">
        <button
          v-for="(slide, index) in milestoneSlides"
          :key="slide.id"
          type="button"
          class="h-2.5 w-16 rounded-full transition sm:w-24"
          :class="index === activeIndex ? 'bg-[#C8A951]' : 'bg-[#D9D9D9]'"
          :aria-label="`Go to ${slide.title}`"
          @click="goTo(index)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.milestone-wave {
  clip-path: polygon(0 10%, 20% 14%, 40% 9%, 60% 2%, 80% 10%, 100% 16%, 100% 86%, 80% 88%, 60% 92%, 40% 88%, 20% 82%, 0 84%);
}
</style>
