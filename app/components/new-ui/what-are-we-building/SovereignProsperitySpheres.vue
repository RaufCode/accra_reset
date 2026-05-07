<script setup>
import { sphereAnnexItems } from '../annex/sphereAnnexData.js'
</script>

<template>
  <section id="sovereignty-logic" class="bg-[#0D1B3E] font-['Montserrat'] text-[#0D1B3E]">
    <div class="bg-white px-4 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl text-center">
        <h2 class="new-ui-section-title tracking-[0.04em]">
          Sovereign Prosperity Spheres
        </h2>
        <div class="new-ui-body-lg mx-auto mt-12 max-w-[50rem] space-y-6 text-left">
          <p>
            Sovereign Prosperity Spheres are the Accra Reset's execution framework for
            cross-border development. They are defined as minimally viable geo-economic
            platforms where neighbouring states coordinate policy, finance, production, and
            infrastructure to unlock shared growth.
          </p>
          <p>
            The defining word is "minimally" - the Spheres are not utopian continental
            visions. They are precisely scoped platforms, anchored in the economic geographies
            where the conditions for accelerated transformation are already present.
          </p>
          <p>
            Each Sphere combines five capabilities: finance and risk-sharing; industrial
            production capacity; trade and logistics infrastructure; skills and labour
            mobility; and digital public infrastructure. The presidential champions of each
            Sphere are named, accountable, and on the record.
          </p>
        </div>
      </div>
    </div>

    <div class="px-4 py-16 md:px-8 md:py-24">
      <div class="relative mx-auto max-w-5xl">
        <img src="/new-ui-images/map.svg" alt="Map of Africa showing sovereign prosperity sphere regions" class="mx-auto w-full" loading="lazy" decoding="async"/>

        <NuxtLink
          v-for="marker in sphereAnnexItems"
          :key="marker.slug"
          :to="`/annex/sovereign-prosperity-spheres?sphere=${marker.slug}`"
          :class="[
            'group absolute flex w-[8.5rem] -translate-x-1/2 flex-col items-center gap-2 text-center text-white transition md:w-[16.25rem] md:gap-3',
            marker.mapClassName,
          ]"
        >
          <p class="text-[0.65rem] font-bold leading-snug transition group-hover:text-[#C8A951] md:text-base">
            {{ marker.mapTitle }}
          </p>
          <img
            src="/new-ui-images/figma/map-locator.svg"
            alt=""
            class="h-11 w-11 transition duration-200 group-hover:scale-105 md:h-24 md:w-24"
            loading="lazy"
            decoding="async"
          >
        </NuxtLink>
      </div>

      <div class="mx-auto mt-12 flex max-w-7xl flex-wrap justify-center gap-4">
        <NuxtLink
          v-for="marker in sphereAnnexItems"
          :key="`${marker.slug}-pill`"
          :to="`/annex/sovereign-prosperity-spheres?sphere=${marker.slug}`"
          class="rounded-full border border-[#C8A951] px-5 py-3 text-sm font-medium uppercase tracking-[0.08em] text-white transition hover:bg-white/10 hover:text-[#C8A951]"
        >
          {{ marker.label }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
