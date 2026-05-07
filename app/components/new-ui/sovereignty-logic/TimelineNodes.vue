<script setup>
import { journeyEvents } from './journeyData.js'

function getLocationLines(locationLine) {
  const segments = locationLine.split(',').map((segment) => segment.trim()).filter(Boolean)

  if (segments.length === 0) return []

  const [firstSegment, ...rest] = segments
  const firstParts = firstSegment.split(' - ').map((segment) => segment.trim()).filter(Boolean)

  if (firstParts.length > 1) {
    return [...firstParts, ...rest]
  }

  return segments
}
</script>

<template>
  <section class="relative overflow-hidden bg-[#11214b] px-4 py-20 font-['Montserrat'] text-white md:px-8 md:py-24">
    <div class="relative mx-auto max-w-7xl">
      <h2 class="new-ui-section-title text-center tracking-[0.08em] text-white">
        Timeline Nodes
      </h2>

      <div class="mt-14 space-y-10 xl:hidden">
        <NuxtLink
          v-for="event in journeyEvents"
          :key="event.slug"
          :to="`/sovereignty-logic/${event.slug}`"
          class="block rounded-[2rem] border border-white/10 bg-white/4 px-6 py-7 transition hover:border-white/30 hover:bg-white/8"
        >
          <p class="text-xl font-semibold text-white md:text-2xl">
            {{ event.month }}
          </p>

          <div class="mt-4 h-16 w-[3px] rounded-full bg-white/90" />

          <div class="mt-4 space-y-1 text-sm leading-snug text-white/88 md:text-base">
            <p
              v-for="line in getLocationLines(event.locationLine)"
              :key="`${event.slug}-${line}`"
            >
              {{ line }}
            </p>
          </div>
        </NuxtLink>
      </div>

      <div class="relative mt-16 hidden xl:block">
        <div class="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
          <div class="wave-band wave-band-back" />
          <div class="wave-band wave-band-front" />
        </div>

        <div class="grid grid-cols-5 gap-6">
          <article
            v-for="event in journeyEvents"
            :key="event.slug"
            class="relative h-[25rem]"
          >
            <NuxtLink
              :to="`/sovereignty-logic/${event.slug}`"
              class="absolute inset-0 z-20 rounded-[2rem]"
              :aria-label="`Open ${event.title}`"
            />

            <div
              :class="[
                'relative z-10 flex h-full items-center justify-center',
                event.timelineDirection === 'down' ? 'pb-[12.5rem]' : 'pt-[12.5rem]',
              ]"
            >
              <div class="mx-auto max-w-[15rem] text-center">
                <h3 class="text-[1.9rem] font-semibold leading-none text-white">
                  {{ event.month }}
                </h3>

                <div class="mt-4 space-y-1 text-[1.02rem] leading-[1.18] text-white/88">
                  <p
                    v-for="line in getLocationLines(event.locationLine)"
                    :key="`${event.slug}-${line}`"
                  >
                    {{ line }}
                  </p>
                </div>
              </div>
            </div>

            <div
              :class="[
                'absolute left-1/2 z-10 w-[3px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.2)]',
                event.timelineDirection === 'down'
                  ? 'top-[14.7rem] h-[5.4rem]'
                  : 'top-[9.9rem] h-[5.4rem]',
              ]"
            />
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wave-band {
  height: 10rem;
  background-image:
    linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02)),
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.18) 0,
      rgba(255, 255, 255, 0.18) 2px,
      transparent 2px,
      transparent 10px
    );
}

.wave-band-back {
  opacity: 0.3;
  clip-path: polygon(
    0 56%,
    5% 44%,
    10% 60%,
    15% 40%,
    20% 57%,
    25% 43%,
    30% 62%,
    35% 45%,
    40% 58%,
    45% 40%,
    50% 61%,
    55% 44%,
    60% 59%,
    65% 41%,
    70% 63%,
    75% 46%,
    80% 57%,
    85% 42%,
    90% 60%,
    95% 44%,
    100% 55%,
    100% 72%,
    0 72%
  );
}

.wave-band-front {
  margin-top: -8.75rem;
  opacity: 0.5;
  clip-path: polygon(
    0 48%,
    5% 38%,
    10% 54%,
    15% 34%,
    20% 51%,
    25% 37%,
    30% 57%,
    35% 39%,
    40% 52%,
    45% 36%,
    50% 56%,
    55% 38%,
    60% 53%,
    65% 35%,
    70% 58%,
    75% 40%,
    80% 50%,
    85% 36%,
    90% 55%,
    95% 39%,
    100% 48%,
    100% 67%,
    0 67%
  );
}
</style>
