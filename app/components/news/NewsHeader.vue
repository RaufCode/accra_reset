<template>
    <section class="bg-white text-black min-h-[60vh] pb-10 px-4">
        <!-- Header + Intro -->
        <div class="">
            <div class="">
                <div
                    class="flex items-center justify-between w-full max-w-7xl mx-auto py-5"
                >
                    <NuxtLink to="/">
                        <figure class="h-16">
                            <img
                                src="/assets/Logo.jpeg"
                                alt="Logo"
                                class="w-full h-full object-contain"
                            />
                        </figure>
                    </NuxtLink>
                    <nav class="flex items-center gap-4">
                        <NuxtLink
                            to="/"
                            class="py-2 px-3 md:px-4 hover:text-blue-600 transition"
                            >Home</NuxtLink
                        >
                        <!-- <NuxtLink to="/livestream" class="py-2 px-3 md:px-4 hover:text-blue-600 transition">Livestream</NuxtLink> -->
                    </nav>
                </div>
            </div>
            <!-- Introduction under header on small screens -->
            <div class="w-full max-w-7xl mx-auto mt-5 md:mt-16">
                <h1
                    class="text-3xl md:text-4xl mb-2 md:mb-4 ext-3xl tracking-wide lg:text-6xl font-medium"
                >
                    Accra Reset Publications
                </h1>
                <p class="max-w-4xl leading-relaxed text-lg">
                    This page features articles, policy reflections, and
                    research insights produced in support of the Accra Reset
                    agenda. Each publication is designed to inform public
                    discourse, clarify complex issues, and contribute to
                    practical solutions for national development.
                </p>

                <h1
                    class="text-3xl md:text-4xl mb-2 md:mb-4 ext-3xl tracking-wide lg:text-6xl font-medium mt-5 md:mt-16"
                >
                    Stay Updated
                </h1>
                <p class="max-w-4xl leading-relaxed text-lg mb-7">
                    Stay informed with newly released articles, policy
                    reflections, and research insights supporting the Accra
                    Reset agenda.
                </p>
                <h1
                    class="text-3xl md:text-4xl mb-2 md:mb-4 ext-3xl tracking-wide lg:text-6xl font-medium mt-5 md:mt-16"
                >
                    Content
                </h1>
            </div>
        </div>
    </section>
</template>
