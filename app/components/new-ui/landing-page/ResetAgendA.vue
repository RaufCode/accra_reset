<script setup>
import { ref } from 'vue'

const cards = [
  {
    title: 'Sovereignty as Practice',
    body: 'The Reset translates a contested political concept into a measurable discipline - covering negotiation capacity, execution systems, and coalition-building. Sovereignty that cannot be practised is sovereignty in name only.',
    icon: 'globe',
    link: '/how-it-works#sovereignty-logic',
  },
  {
    title: 'Sovereign Prosperity Spheres',
    body: 'Minimally viable geo-economic platforms where neighbouring states coordinate policy, finance, and production to unlock cross-border value chains. The Great Lakes and the Nile Basin are where this begins.',
    icon: 'hexagon',
    link: '/what-are-we-building#sovereignty-logic',
  },
  {
    title: 'Execution as Accountability',
    body: 'The Reset operates a public Action Ledger. Commitments made in high-level convening are tracked against delivery milestones. The vocabulary of ambition must be redeemed in the currency of outcomes.',
    icon: 'handshake',
    link: '/sovereignty-logic',
  },
  {
    title: 'The North - South Dialogues',
    body: 'A focused plurilateral process where Global South and Global North partners move beyond declarations to concrete joint action - on health governance & architecture, critical minerals, skills mobility, and digital infrastructure (including AI).',
    icon: 'compass',
    link: '/annex/flagship-enablers',
  },
]

const cardsRail = ref(null)

function scrollCards(direction) {
  const rail = cardsRail.value

  if (!rail) return

  rail.scrollBy({
    left: rail.clientWidth * 0.82 * direction,
    behavior: 'smooth',
  })
}
</script>

<template>
  <section class="bg-white px-4 py-20 lg:py-24">
    <div class="mx-auto max-w-7xl font-['Montserrat']">
      <div class="mx-auto max-w-3xl text-center">
        <h2 class="new-ui-section-title tracking-[0.08em] text-[#0D1B3E]">
          The RESET AGENDA
        </h2>
      </div>

      <div
        ref="cardsRail"
        class="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none]"
      >
        <article
          v-for="card in cards"
          :key="card.title"
          class="group flex min-h-[343px] w-[90%] min-w-[90%] snap-center flex-col rounded-[32px] border border-[#C8A951]/40 bg-white px-6 py-7 text-[#0D1B3E] shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-2 hover:border-[#C8A951] hover:shadow-[0_12px_40px_rgba(200,169,81,0.15)] sm:w-[24rem] sm:min-w-[24rem] md:w-[25.5rem] md:min-w-[25.5rem] md:px-8 md:py-9"
        >
          <div class="flex items-start gap-5">
            <div class="mt-1 flex h-14 w-14 shrink-0 items-center justify-center text-[#C8A951]">
              <svg
                v-if="card.icon === 'globe'"
                viewBox="0 0 64 64"
                class="h-14 w-14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="30" cy="32" r="18" stroke="currentColor" stroke-width="2.4" />
                <path d="M12 32H48" stroke="currentColor" stroke-width="2.4" />
                <path d="M30 14C35.2 19.4 37.8 25.4 37.8 32C37.8 38.6 35.2 44.6 30 50" stroke="currentColor" stroke-width="2.4" />
                <path d="M30 14C24.8 19.4 22.2 25.4 22.2 32C22.2 38.6 24.8 44.6 30 50" stroke="currentColor" stroke-width="2.4" />
                <path d="M39 14L52 14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                <path d="M46 8L52 14L46 20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

              <svg
                v-else-if="card.icon === 'hexagon'"
                viewBox="0 0 64 64"
                class="h-14 w-14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 8H42L55 20V44L42 56H22L9 44V20L22 8Z"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linejoin="round"
                />
                <path d="M22 8L32 20L42 8" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" />
                <path d="M9 20H55" stroke="currentColor" stroke-width="2.4" />
                <path d="M19 44H45" stroke="currentColor" stroke-width="2.4" />
              </svg>

              <svg
                v-else-if="card.icon === 'handshake'"
                viewBox="0 0 64 64"
                class="h-14 w-14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11 24L20 16L29 24L24 29C22.2 30.8 19.4 31.1 17.3 29.8L11 26V24Z"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linejoin="round"
                />
                <path
                  d="M53 24L44 16L35 24L40 29C41.8 30.8 44.6 31.1 46.7 29.8L53 26V24Z"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linejoin="round"
                />
                <path
                  d="M24 29L29.5 34.5C31.4 36.4 34.6 36.4 36.5 34.5L40 31"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19 32L26.5 39.5C28.4 41.4 31.6 41.4 33.5 39.5L35 38"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15 36L21.5 42.5C23.4 44.4 26.6 44.4 28.5 42.5L30 41"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11 40L16 45C17.9 46.9 21.1 46.9 23 45"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <svg
                v-else
                viewBox="0 0 64 64"
                class="h-14 w-14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="32" cy="32" r="20" stroke="currentColor" stroke-width="2.4" />
                <path d="M32 16V24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                <path d="M48 32H40" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                <path d="M32 48V40" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                <path d="M16 32H24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                <path d="M32 32L43 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M43 16V21H38" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>

            <h3 class="text-xl font-bold uppercase leading-tight tracking-[0.03em] md:text-2xl">
              {{ card.title }}
            </h3>
          </div>

          <p class="mt-6 flex-1 text-sm leading-7 text-[#0D1B3E]/90 md:text-base">
            {{ card.body }}
          </p>

          <NuxtLink
            :to="card.link"
            class="mt-8 inline-flex w-max items-center gap-3 rounded-2xl text-sm font-bold uppercase tracking-[0.08em] text-[#0D1B3E] transition-all duration-300 hover:text-[#C8A951]"
          >
            <span>Learn More</span>
            <svg width="46" height="26" viewBox="0 0 46 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="transition-transform duration-300 group-hover:translate-x-2">
              <path d="M1 13H45" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M32 1C32.5 9.2 40 12.3 45 13C40 13.7 32.5 16.8 32 25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </NuxtLink>
        </article>
      </div>

      <div class="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A951] text-[#0D1B3E] transition-colors hover:bg-[#0D1B3E] hover:text-white"
          aria-label="Scroll reset agenda left"
          @click="scrollCards(-1)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M14.5 5L7.5 12L14.5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A951] text-[#0D1B3E] transition-colors hover:bg-[#0D1B3E] hover:text-white"
          aria-label="Scroll reset agenda right"
          @click="scrollCards(1)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M9.5 5L16.5 12L9.5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
div::-webkit-scrollbar {
  display: none;
}
</style>
