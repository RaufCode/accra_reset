<template>
  <section
    id="what-are-we-building"
    class="relative flex min-h-screen items-center overflow-hidden bg-[#212121] px-4 py-24 text-white md:px-8"
  >
    <div class="absolute inset-0">
      <img
        src="/new-ui-images/figma/what-building-hero.jpg"
        alt=""
        class="h-full w-full object-cover"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      >
      <div class="absolute inset-0 bg-black/80" />
    </div>

    <NavBar active-page="what-are-we-building" />

    <div class="relative mx-auto flex w-full max-w-5xl font-['Montserrat']">
      <div class="max-w-4xl pt-24 md:pt-28">
        <h1
          class="new-ui-hero-title max-w-[58rem] text-[#C8A951]"
        >
          From Ambition to Execution: What the Accra Reset Is Actually Delivering
        </h1>

        <div class="mt-8 flex items-start gap-4 md:mt-10 md:gap-5">
          <span class="mt-1 block h-24 w-0.5 shrink-0 bg-[#C8A951] md:h-28" />
          <p class="new-ui-lead max-w-4xl text-white/72">
            The Accra Reset is organised around three interlocking delivery mechanisms:
            Sovereign Prosperity Spheres as the geographical execution framework; flagship
            technical enablers that provide the instruments of sovereign capacity; and the
            North-South Dialogues as the negotiation architecture for translating political
            commitments into joint action.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
