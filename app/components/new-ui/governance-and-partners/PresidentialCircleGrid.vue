<script setup>
import { presidents } from './governanceData'
</script>

<template>
  <section class="bg-[#0D1B3E] px-4 py-16 font-['Montserrat'] text-white md:px-8 md:py-20">
    <div class="mx-auto max-w-[57.2rem]">
      <div class="grid gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="president in presidents"
          :key="president.name"
          class="w-full"
        >
          <img
            :src="president.image"
            :alt="president.name"
            class="h-[20rem] w-full rounded bg-white object-cover sm:h-[22rem] md:h-[23.875rem]"
            loading="lazy"
            decoding="async"
          >
          <div class="mt-6 uppercase">
            <h3 class="text-base font-bold leading-tight">
              {{ president.name }}
            </h3>
            <p class="mt-2 text-[0.7rem] font-medium leading-snug text-white/95">
              {{ president.title }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
