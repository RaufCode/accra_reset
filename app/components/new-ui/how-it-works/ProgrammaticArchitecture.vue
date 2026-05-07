<script setup>
const buckets = [
  {
    title: 'Thought Leadership',
    icon: '/new-ui-images/how-it-works/thought-leadership.svg',
  },
  {
    title: 'High-Level Advocacy',
    icon: '/new-ui-images/how-it-works/high-level-advocacy.svg',
  },
  {
    title: 'Anchor Partnerships',
    icon: '/new-ui-images/how-it-works/anchor-partnerships.svg',
  },
  {
    title: 'Direct Secretariat Action',
    icon: '/new-ui-images/how-it-works/direct-secretariat-action.svg',
  },
]
</script>

<template>
  <section class="bg-white font-['Montserrat'] text-[#0D1B3E]">
    <div class="bg-[#0D1B3E] px-4 py-10 md:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="new-ui-section-title text-center tracking-[0.04em] text-white">
          The Pragmatic Architecture
        </h2>

        <div class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div
            v-for="bucket in buckets"
            :key="bucket.title"
            class="flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-5"
          >
            <img :src="bucket.icon" :alt="`${bucket.title} icon`" class="h-14 w-14 shrink-0">
            <h3 class="text-base uppercase leading-snug text-white md:text-xl">
              {{ bucket.title }}
            </h3>
          </div>
        </div>
      </div>
    </div>

    <div class="px-4 py-16 md:px-8 md:py-20">
      <div class="new-ui-body-lg mx-auto max-w-[50rem] space-y-8">
        <p>
          Under the Club of Accra, the Accra Reset mission is implemented through four
          programmatic buckets. Thought leadership - generating the analytical work,
          narratives, and intellectual frameworks for a new development paradigm, led by the
          Global College of Advisors and affiliates including the African Council on Global
          Affairs, Georgetown University, and the Confederation of Indian Industry.
        </p>
        <p>
          High-Level Advocacy - a time-bound High-Level Panel and a political panel of Heads
          of State developing concrete proposals to reform global health governance and,
          progressively, development finance architecture.
        </p>
        <p>
          Anchor Partnerships - strategy labs, pilots, and scale-up vehicles including
          SUSTAIN, the 4D platforms (ProPer, PanaBIOS, AfCFTA Hub, and the Trillion-Dollar
          Fund), and other initiatives demonstrating what country-led, sovereignty-respecting
          development looks like in practice.
        </p>
        <p>
          Direct Secretariat Action - coordinating OCTagon, the Digital Skills Passport, the
          Virtual Dealroom, and related workstreams under the guidance of the Presidential
          Council and the Global College.
        </p>
      </div>
    </div>
  </section>
</template>
