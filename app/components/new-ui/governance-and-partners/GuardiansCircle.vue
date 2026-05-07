<script setup>
import { guardians } from './governanceData'
</script>

<template>
  <section class="bg-white font-['Montserrat']">
    <div class="bg-[#0D1B3E] px-4 py-16 text-white md:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="new-ui-section-title text-center tracking-[0.04em]">
          The Guardians Circle
        </h2>

        <div class="guardians-rail mt-16 overflow-x-auto pb-4">
          <div class="flex min-w-max gap-9 pr-8">
            <article
              v-for="guardian in guardians"
              :key="guardian.name"
              class="flex w-[17rem] items-center gap-4 sm:w-[18rem] md:w-[19rem]"
            >
              <img
                :src="guardian.image"
                :alt="guardian.name"
                class="h-20 w-20 rounded-[2rem] bg-white object-contain p-1.5 sm:h-24 sm:w-24 sm:rounded-[2.5rem] sm:p-2"
                loading="lazy"
                decoding="async"
              >
              <div class="w-[10.5rem] uppercase text-white sm:w-[11.7rem]">
                <h3 class="text-sm font-bold leading-tight sm:text-base">
                  {{ guardian.name }}
                </h3>
                <p class="mt-3 text-[0.62rem] leading-snug text-white/92">
                  {{ guardian.title }}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>

    <div class="px-4 py-16 text-[#0D1B3E] md:px-8 md:py-20">
      <div class="new-ui-body-lg mx-auto max-w-[50rem]">
        <p>
          The Guardians' Circle comprises former Heads of State and eminent global figures
          who have governed through moments of structural transition.
        </p>
        <p class="mt-8">
          Their role within the Accra Reset is neither administrative nor managerial. It is
          moral, strategic, and political. They safeguard the principles that underpin the
          initiative - sovereignty, equity, mutual respect, and shared responsibility - and
          they provide continuity across electoral cycles and institutional transitions.
        </p>
        <p class="mt-8">
          The Guardians' Circle is constitutionally separate from the Club of Accra but
          operates in close relationship with it, providing political signalling,
          coalition-building, and legitimacy across regions and constituencies.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.guardians-rail {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.guardians-rail::-webkit-scrollbar {
  display: none;
}
</style>
