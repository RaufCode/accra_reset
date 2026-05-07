<script setup>
const enablers = [
  {
    title: 'OCTagon: One Compact Template for Aligning the Global Order with the National Interest',
    body: 'OCTagon is the Accra Reset\'s flagship dealmaking suite - a practical instrument for moving from aspirational dialogue to execution discipline.',
    icon: '/new-ui-images/figma/flagship-align.svg',
  },
  {
    title: 'The Global Union of Negotiators for Sovereignty (GUNS)',
    body: 'Called TopGuns in its public-facing register, GUNS is a credentialing and practice consortium for sovereign negotiators across the Global South.',
    icon: '/new-ui-images/figma/flagship-hexagon.svg',
  },
  {
    title: 'The Global Digital Skills Passport',
    body: 'Free movement of people across African borders is a legal commitment. The Global Skills Passport makes it an economic reality',
    icon: '/new-ui-images/figma/flagship-globe-arrow.svg',
  },
  {
    title: 'The North - South Dialogues',
    body: 'A focused plurilateral process co-convened with a major European country for Global South and Global North partners to move beyond statements to concrete joint action.',
    icon: '/new-ui-images/figma/flagship-handshake.svg',
  },
]
</script>

<template>
  <section id="how-it-works" class="relative overflow-hidden bg-white font-['Montserrat'] text-white">
    <div class="absolute inset-0">
      <img
        src="/new-ui-images/figma/flagship-bg.jpg"
        alt=""
        class="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      >
      <div class="absolute inset-0 bg-black/80" />
    </div>

    <div class="relative px-4 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-7xl">
        <h2 class="new-ui-section-title text-center tracking-[0.04em]">
          Flagship Enablers
        </h2>

        <div
          class="enabler-carousel mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 md:gap-6"
        >
          <article
            v-for="enabler in enablers"
            :key="enabler.title"
            class="min-h-[20rem] w-[88%] shrink-0 snap-start rounded-[2rem] border border-[#C8A951] bg-transparent p-6 md:w-[24rem] md:p-8"
          >
            <div class="flex items-start gap-5">
              <img :src="enabler.icon" :alt="`${enabler.title} icon`" class="h-12 w-12 shrink-0 md:h-16 md:w-16" loading="lazy" decoding="async">
              <h3 class="text-sm font-semibold uppercase leading-snug md:text-base">
                {{ enabler.title }}
              </h3>
            </div>

            <p class="mt-7 text-sm leading-relaxed text-white/90 md:text-base">
              {{ enabler.body }}
            </p>

            <NuxtLink
              to="/annex/flagship-enablers"
              class="mt-8 inline-flex items-center gap-3 text-sm font-medium capitalize text-white transition hover:text-[#C8A951]"
            >
              <span>learn more</span>
              <svg width="47" height="27" viewBox="0 0 47 27" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-6 w-10">
                <path
                  d="M0 12.7642L46 12.7642M46 12.7642C41.6764 12.4575 32.7048 9.49699 31.4077 0.109375M46 12.7642C41.3675 13.7613 31.8709 16.9058 31.4077 26.1094"
                  stroke="currentColor"
                  stroke-width="1.6"
                />
              </svg>
            </NuxtLink>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enabler-carousel {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.enabler-carousel::-webkit-scrollbar {
  display: none;
}
</style>
