<template>
    <section class="new-ui-hero relative flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-[#0D1B3E] bg-[url('/new-ui-images/bg.svg')] bg-cover bg-center px-5 py-28 text-center font-['Montserrat'] md:px-8">
        <div class="absolute inset-0 bg-gradient-to-b from-[#0D1B3E]/90 via-[#0D1B3E]/70 to-[#0D1B3E]/90 mix-blend-multiply"></div>
        <NavBar class="z-20" />
        <div class="relative z-10 mx-auto max-w-4xl space-y-8 text-left md:space-y-11">
        <h1 class="new-ui-hero-title text-[#C8A951]">Sovereignty Is Not a Slogan. It Is a Discipline of Delivery.</h1>
        <p class="new-ui-lead border-l-4 border-[#C8A951] pl-5 text-white/70">The Accra Reset is a Head-of-State-anchored initiative to rebuild global development cooperation around practical sovereignty, execution capacity, and shared prosperity - in the Global South and beyond.</p>
        <div class="flex w-full flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <NuxtLink to="/the-accra-reset"  class="group inline-flex w-full sm:w-max justify-center items-center gap-4 rounded-lg border border-[#C8A951] bg-[#C8A951] px-6 py-3.5 text-[#0D1B3E] font-bold transition-all duration-300 hover:scale-[1.02] hover:bg-[#C8A951]/90">
                <span>Understand the Reset</span> 
                <svg width="47" height="27" viewBox="0 0 47 27" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-9 transition-transform duration-300 group-hover:translate-x-1 md:h-6 md:w-10">
                    <path d="M0 12.7642L46 12.7642M46 12.7642C41.6764 12.4575 32.7048 9.49699 31.4077 0.109375M46 12.7642C41.3675 13.7613 31.8709 16.9058 31.4077 26.1094" stroke="currentColor" stroke-width="1.6"/>
                </svg>
            </NuxtLink>
            <NuxtLink to="#" class="inline-flex w-full sm:w-max justify-center items-center gap-4 rounded-lg border border-[#C8A951] bg-transparent px-6 py-3.5 text-[#C8A951] font-bold transition-all duration-300 hover:scale-[1.02] hover:bg-[#C8A951]/10">
                <span>Read the Davos Statement</span>
            </NuxtLink>
        </div>
        </div>
    </section>
</template>
