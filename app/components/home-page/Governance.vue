<script setup>
    const guardians = [
        { src: "/svg/gro.svg", alt: "Guardian Gro" },
        { src: "/svg/hellen.svg", alt: "Guardian Hellen" },
        { src: "/svg/romano.svg", alt: "Guardian Romano" },
        { src: "/svg/joyce.svg", alt: "Guardian Joyce" },
        { src: "/svg/ellen.svg", alt: "Guardian Ellen" },
        { src: "/svg/obasnjo.svg", alt: "Guardian Obasanjo" },
        { src: "/svg/amiina.svg", alt: "Guardian Amiina" },
        { src: "/svg/ban.svg", alt: "Guardian Ban" },
        { src: "/svg/patersson.svg", alt: "Guardian Patersson" },
        { src: "/svg/zuma.svg", alt: "Guardian Zuma" },
    ];
</script>

<template>
    <section id="gov" class="bg-black py-10 px-4 text-white">
        <div class="max-w-7xl mx-auto">
            <h2 class="text-3xl lg:text-6xl font-medium">
                The Guardians' Circle
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
                <img
                    v-for="(guardian, index) in guardians"
                    :key="index"
                    :src="guardian.src"
                    :alt="guardian.alt"
                    loading="lazy"
                    class="w-full h-auto object-contain"
                />
            </div>
        </div>
    </section>
</template>
