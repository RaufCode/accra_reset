<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'

const events = [
  {
    main_title: 'August 2025 - Accra, Ghana',
    title: 'Africa Health Sovereignty Summit',
    body: 'The founding convening. President Mahama brought together Heads of State, WHO representatives, African development institutions, and private sector leaders around a shared diagnosis: that health sovereignty requires structural reform, not incremental funding.',
  },
  {
    main_title: 'September 2025 - New York, USA',
    title: '80th UN General Assembly',
    body: 'The Accra Reset was unveiled on the sidelines of UNGA 80. The Presidential Council and Guardians Circle were formally announced. Serving and former Heads of State joined the platform. The initiative crossed from aspiration into institution.',
  },
  {
    main_title: 'January 2026 - Davos, Switzerland',
    title: 'World Economic Forum Annual Meeting',
    body: 'The Club of Accra hosted a high-level dialogue on the margins of WEF. The OCTagon-Health suite was soft-launched, the High-Level Panel on Global Health Architecture and Governance Reform was convened, and the first cohort of pathfinder private sector partners was recruited.',
  },
  {
    main_title: 'February 2026 - Addis Ababa, Ethiopia',
    title: 'African Union Summit - The Addis Reckoning',
    body: 'At the 39th Ordinary Session of the AU Assembly, the Accra Reset convened Heads of State, the AU Commission, AUDA-NEPAD, and the Alliance of African Multilateral Financial Institutions. Three formal launches followed: the sovereign financing facility, the Global Digital Skills Passport roadmap, and the Sovereign Negotiators Network.',
  },
  
]

const activeIndex = ref(0)
const cardRefs = ref([])

function setCardRef(element, index) {
  if (!element) {
    return
  }

  cardRefs.value[index] = element
}

function scrollToCard(index) {
  const target = cardRefs.value[index]
  if (!target) {
    return
  }

  target.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'center',
  })
}

function showPrevious() {
  activeIndex.value = (activeIndex.value - 1 + events.length) % events.length
}

function showNext() {
  activeIndex.value = (activeIndex.value + 1) % events.length
}

watch(activeIndex, (index) => {
  scrollToCard(index)
})

onMounted(async () => {
  await nextTick()
  scrollToCard(activeIndex.value)
})
</script>

<template>
  <section class="bg-white px-4 py-24 md:px-8 md:py-28 lg:py-32">
    <div class="mx-auto max-w-7xl">
      <div class="mx-auto max-w-4xl text-center">
        <h2
          class="text-[1.75rem] font-bold uppercase tracking-[0.04em] text-[#0D1B3E] md:text-[2.25rem]"
        >
          The Journey
        </h2>
      </div>

      <div class="mt-14 md:mt-20">
        <div
          class="reset-events flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 py-10 md:gap-6 md:px-4"
        >
          <article
            v-for="(event, index) in events"
            :key="event.main_title"
            :ref="(element) => setCardRef(element, index)"
            :class="[
              'min-h-[12.5rem] w-[22rem] shrink-0 snap-center rounded-2xl border bg-white px-6 py-6 text-left transition-all duration-500 md:w-[28rem] md:px-7 md:py-7 lg:w-[31rem]',
              index === activeIndex
                ? 'border-[#C8A951] scale-[1.03] shadow-[0_12px_40px_rgba(200,169,81,0.15)] opacity-100'
                : 'border-[#C8A951]/30 scale-100 shadow-sm opacity-50 hover:opacity-80 hover:border-[#C8A951]/60 cursor-pointer',
            ]"
            @mouseenter="activeIndex = index"
            @focusin="activeIndex = index"
          >
            <p class="text-base font-semibold leading-tight text-[#2C5C42] md:text-[1.05rem]">
              {{ event.main_title }}
            </p>
            <h3 class="mt-3 text-[0.95rem] font-semibold text-[#111111] md:text-[1rem]">
              {{ event.title }}
            </h3>
            <p class="mt-3 text-[0.92rem] leading-6 text-[#111111] md:text-[0.98rem]">
              {{ event.body }}
            </p>
          </article>
        </div>

        <div class="mt-10 flex items-center justify-between px-4 text-[#C8A951] md:mt-14 md:px-14">
          <button
            type="button"
            class="inline-flex h-12 w-12 items-center justify-center transition-transform duration-200 hover:-translate-x-1"
            aria-label="Previous accra reset event"
            @click="showPrevious"
          >
            <svg
              width="46"
              height="26"
              viewBox="0 0 46 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M45 13H1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path
                d="M14 1C13.5 9.2 6 12.3 1 13C6 13.7 13.5 16.8 14 25"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            class="inline-flex h-12 w-12 items-center justify-center transition-transform duration-200 hover:translate-x-1"
            aria-label="Next accra reset event"
            @click="showNext"
          >
            <svg
              width="46"
              height="26"
              viewBox="0 0 46 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M1 13H45" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path
                d="M32 1C32.5 9.2 40 12.3 45 13C40 13.7 32.5 16.8 32 25"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reset-events {
  scrollbar-width: none;
}

.reset-events::-webkit-scrollbar {
  display: none;
}
</style>
