<script setup>
import { ref } from 'vue'

const guardians = [
  {
    name: 'H.E. Olusegun Obasanjo',
    title: 'Former President, Federal Republic of Nigeria',
    image: '/new-ui/guardians/olusegun-obasanjo.png',
  },
  {
    name: 'H.E. Ellen Johnson-Sirleaf',
    title: 'Former President, Republic of Liberia',
    image: '/new-ui/guardians/ellen-johnson-sirleaf.png',
  },
  {
    name: 'H.E. Joyce Banda',
    title: 'Former President, Republic of Malawi',
    image: '/new-ui/guardians/joyce-banda.png',
    imageClass: 'object-top',
  },
  {
    name: 'H.E. Ameenah Gurib-Fakim',
    title: 'Former President, Republic of Mauritius',
    image: '/new-ui/guardians/ameenah-gurib-fakim.png',
  },
  {
    name: 'H.E. Jakaya Mrisho Kikwete',
    title: 'Former President, United Republic of Tanzania',
    image: '/new-ui/guardians/jakaya-kikwete.png',
  },
  {
    name: 'Rt. Hon. Helen Clark',
    title: 'Former Prime Minister, New Zealand',
    image: '/new-ui/guardians/helen-clark.png',
  },
  {
    name: 'H.E. John Agyekum Kufuor',
    title: 'Former President, Republic of Ghana',
    image: '/new-ui/guardians/john-kufuor.png',
    imageClass: 'object-top',
  },
  {
    name: 'H.E. Catherine Samba-Panza',
    title: 'Former President, Central African Republic',
    image: '/new-ui/guardians/catherine-samba-panza.png',
    imageClass: 'object-top',
  },
]

const guardiansRail = ref(null)

function scrollGuardians(direction) {
  const rail = guardiansRail.value

  if (!rail) return

  rail.scrollBy({
    left: rail.clientWidth * 0.78 * direction,
    behavior: 'smooth',
  })
}
</script>

<template>
  <section
    id="governance-and-partners"
    class="bg-[#0D1B3E] px-4 py-20 text-white md:py-24 lg:py-28"
  >
    <div class="mx-auto max-w-7xl font-['Montserrat']">
      <div class="mx-auto max-w-[68rem] text-center">
        <h2
          class="text-xl font-bold uppercase tracking-[0.06em] text-white md:text-3xl lg:text-[1.9rem]"
        >
          Guided by Leaders Who Have Governed Through Crisis
        </h2>
        <p
          class="mx-auto mt-6 max-w-[54rem] text-sm leading-relaxed text-[#F5F5F5] md:text-base"
        >
          The Guardians' Circle brings together former Heads of State and eminent global
          figures who have led countries through moments of structural transition. Their
          role is not ceremonial. They provide moral authority, strategic stewardship, and
          political continuity across administrations.
        </p>
      </div>

      <div
        ref="guardiansRail"
        class="mt-16 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-6 [scrollbar-width:none] [-ms-overflow-style:none] md:gap-10 lg:mt-24"
      >
        <article
          v-for="guardian in guardians"
          :key="guardian.name"
          class="group flex min-w-[18rem] snap-start items-center gap-4 sm:min-w-[20rem] lg:min-w-[21rem] cursor-pointer"
        >
          <div
            class="h-[100px] w-[100px] shrink-0 overflow-hidden rounded-[40px] bg-white/5 border border-white/10 transition-all duration-500 group-hover:border-[#C8A951]/50 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(200,169,81,0.15)]"
          >
            <img
              :src="guardian.image"
              :alt="guardian.name"
              :class="guardian.imageClass"
              class="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
              loading="lazy"
            />
          </div>

          <div class="max-w-[12rem] uppercase text-[#F5F5F5]">
            <h3 class="text-sm font-bold leading-tight md:text-base">
              {{ guardian.name }}
            </h3>
            <p class="mt-3 text-[0.6rem] leading-[1.45] text-[#F5F5F5] md:text-[0.65rem]">
              {{ guardian.title }}
            </p>
          </div>
        </article>
      </div>

      <div class="mt-5 flex items-center justify-between gap-6 text-[#C8A951] md:mt-7">
        <button
          type="button"
          class="inline-flex h-12 w-12 items-center justify-center transition-transform duration-200 hover:-translate-x-1"
          aria-label="Scroll guardians left"
          @click="scrollGuardians(-1)"
        >
          <svg width="46" height="26" viewBox="0 0 46 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M45 13H1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M14 1C13.5 9.2 6 12.3 1 13C6 13.7 13.5 16.8 14 25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>

        <NuxtLink
          to="/governance-and-partners"
          class="inline-flex items-center gap-3 text-xs uppercase tracking-[0.08em] text-[#F5F5F5] transition-colors hover:text-[#C8A951] md:text-sm"
        >
          <span>See Full Governance</span>
          <svg width="46" height="26" viewBox="0 0 46 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M1 13H45" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M32 1C32.5 9.2 40 12.3 45 13C40 13.7 32.5 16.8 32 25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
div::-webkit-scrollbar {
  display: none;
}
</style>
