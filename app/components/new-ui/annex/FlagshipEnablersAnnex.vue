<script setup>
const sections = [
  {
    title: 'OCTagon: One Compact Template for Aligning the Global Order with the National Interest',
    intro: 'OCTagon is the Accra Reset\'s flagship dealmaking suite - a practical instrument for moving from aspirational dialogue to execution discipline.',
    body: 'It encompasses four interlocking components: the Negotiator Corps, a credentialed cadre of professionals trained in market-shaping dealmaking across health, finance, mining, and digital infrastructure; a Virtual Dealroom-in-a-Box that transforms investment prospectuses into active mobilisation exercises; the Sovereignty Trajectory Score, a tracking instrument that documents milestones and vulnerabilities; and the Trusted Hub, a secure intelligence-sharing architecture for vetted sovereign negotiators.',
  },
  {
    title: 'The Global Union of Negotiators for Sovereignty (GUNS)',
    intro: 'Called TopGuns in its public-facing register, GUNS is a credentialing and practice consortium for sovereign negotiators across the Global South.',
    body: 'It is anchored by a trans-regional network of partner schools - the Africa School of Governance, the ANU Crawford School of Public Policy, the Pacific Institute of Leadership and Governance, and the Lee Kuan Yew School of Public Policy - and operates through a Sovereign Negotiators Network that provides secure peer-to-peer intelligence sharing during active, high-stakes negotiations.',
  },
  {
    title: 'The Global Digital Skills Passport',
    intro: 'Free movement of people across African borders is a legal commitment. The Global Skills Passport makes it an economic reality.',
    body: 'By linking trusted digital identity to credential verification and real labour-market opportunities, the Passport enables skilled professionals - engineers, healthcare workers, technicians, software developers - to move across African countries with verified credentials, matched to demand and supported by partnerships with forward-looking institutions globally.',
  },
  {
    title: 'The North-South Dialogues',
    body: 'A focused plurilateral process co-convened with a major European country for Global South and Global North partners to move beyond statements to concrete joint action. The North-South Dialogues operate across four substantive tracks - critical minerals value optimisation, industrial artificial intelligence, skills and labour mobility, and health systems transformation - each producing joint action dossiers with real projects, real timelines, and real accountability.',
  },
]
</script>

<template>
  <section class="bg-white px-4 pb-24 pt-20 font-['Montserrat'] text-[#0D1B3E] md:px-8 md:pb-28 md:pt-24">
    <div class="mx-auto max-w-5xl">
      <h1 class="text-center text-2xl font-medium uppercase tracking-[0.04em] md:text-4xl">
        Flagship Enablers
      </h1>

      <div class="mt-14 space-y-20 md:mt-16 md:space-y-24">
        <article
          v-for="section in sections"
          :key="section.title"
          class="mx-auto max-w-[50rem]"
        >
          <h2 class="text-xl uppercase leading-tight text-[#C8A951] md:text-3xl">
            {{ section.title }}
          </h2>
          <p
            v-if="section.intro"
            class="mt-3 text-lg leading-relaxed md:text-2xl"
          >
            {{ section.intro }}
          </p>
          <p
            class="text-lg leading-relaxed md:text-2xl"
            :class="section.intro ? 'mt-3' : 'mt-4'"
          >
            {{ section.body }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
