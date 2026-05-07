<script setup>
defineProps({
  event: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="bg-[#070707] px-4 py-24 font-['Montserrat'] text-white md:px-8">
    <div class="mx-auto max-w-5xl">
      <NuxtLink
        to="/the-journey"
        class="inline-flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-[#C8A951] transition hover:opacity-75"
      >
        <span class="text-2xl leading-none">←</span>
        Back to the journey
      </NuxtLink>

      <div class="mt-10 rounded-[2.5rem] border border-[#C8A951] bg-white/[0.08] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.28)] md:p-10">
        <p class="text-sm uppercase tracking-[0.28em] text-white/50">
          {{ event.month }}
        </p>
        <h1 class="new-ui-hero-title mt-4 text-[#C8A951]">
          {{ event.title }}
        </h1>
        <p class="new-ui-body-lg mt-4 text-white/85">
          {{ event.locationLine }}
        </p>

        <div class="mt-10 space-y-8">
          <section
            v-for="section in event.sections"
            :key="section.label"
          >
            <h2 class="new-ui-lead uppercase tracking-[0.14em] text-[#C8A951]">
              {{ section.label }}
            </h2>
            <p class="new-ui-lead mt-3 text-white/92">
              {{ section.body }}
            </p>
          </section>
        </div>

        <section
          v-if="event.documents?.length"
          class="mt-10 rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-6 md:p-7"
        >
          <h2 class="new-ui-lead uppercase tracking-[0.14em] text-[#C8A951]">
            Documents Available
          </h2>
          <ul class="mt-5 grid gap-3">
            <li v-for="document in event.documents" :key="document.label">
              <NuxtLink
                v-if="document.href"
                :to="document.href"
                class="inline-flex items-center gap-2 text-white/90 transition hover:text-[#C8A951]"
              >
                <span>{{ document.label }}</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
              <span v-else class="text-white/72">{{ document.label }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </section>
</template>
