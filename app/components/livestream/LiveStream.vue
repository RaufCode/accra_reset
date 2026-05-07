<script setup>
    useHead({
        title: "Live Stream | ACCRA RESET: DAVOS CONVENING",
        meta: [
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1.0",
            },
            {
                name: "description",
                content:
                    "Live stream of ACCRA RESET: Davos Convening. Defining the Sovereign Future.",
            },
        ],
    });
</script>

<template>
    <main
        class="bg-black text-white min-h-screen flex flex-col items-center justify-center px-5 py-10"
    >
        <!-- Header -->
        <header class="text-center max-w-4xl mb-10">
            <div class="flex justify-center mb-6">
                <img
                    src="/assets/Asset4.svg"
                    class="h-16"
                    alt="Accra Reset Logo"
                />
            </div>

            <h1 class="text-3xl md:text-4xl font-bold mb-2">
                ACCRA RESET: DAVOS CONVENING
            </h1>

            <p class="text-lg md:text-xl mb-4">
                <span class="font-semibold">Theme:</span>
                Defining the Sovereign Future
            </p>

            <p class="text-sm md:text-base opacity-80 mb-6">
                World Economic Forum Annual Meeting 2026<br />
                Belvedere Hotel, Davos<br />
                22 January 2026 · 14:30 – 16:00 CET
            </p>

            <div
                class="inline-flex items-center bg-red-600 px-4 py-2 rounded-full text-sm font-semibold animate-pulse-live"
            >
                <span
                    class="w-2 h-2 bg-white rounded-full mr-2 animate-blink"
                ></span>
                LIVE STREAM
            </div>
        </header>

        <!-- Video Container -->
        <section
            class="w-full max-w-5xl bg-white/5 backdrop-blur-lg rounded-3xl p-5 md:p-8 border border-white/10"
        >
            <div
                class="relative w-full overflow-hidden rounded-2xl shadow-2xl"
                style="padding-top: 56.25%"
            >
                <iframe
                    class="absolute top-0 left-0 w-full h-full rounded-2xl"
                    src="https://www.youtube.com/embed/CvRE7uhADvY?si=Ia2V0zV0zn9fAI5F"
                    title="YouTube video player"
                    frameborder="0"
                    allow="
                        accelerometer;
                        autoplay;
                        clipboard-write;
                        encrypted-media;
                        gyroscope;
                        picture-in-picture;
                        web-share;
                    "
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                ></iframe>
            </div>
        </section>

        <!-- Featured Leaders -->
        <section class="max-w-5xl text-center mt-10">
            <h2 class="text-xl font-semibold mb-4">Featuring Global Leaders</h2>

            <p class="text-sm md:text-base leading-relaxed opacity-90">
                H.E. John Dramani Mahama · H.E. Olusegun Obasanjo · H.E. Félix
                Antoine Tshisekedi Tshilombo · H.E. Abdel Fattah El-Sisi · Dr.
                Ngozi Okonjo-Iweala · Rt. Hon. Helen Clark · H.E. Yemi Osinbajo
                · Tedros Adhanom Ghebreyesus · H.E. Ursula von der Leyen (TBC)
            </p>
        </section>

        <!-- Streaming URL -->
        <div class="mt-8 text-center">
            <p class="text-sm opacity-80 mb-1">Watch live at</p>
            <p class="text-lg font-semibold text-accra-blue">
                accrareset.org/DAVOS/2026/livestream
            </p>
        </div>

        <!-- Footer -->
        <footer
            class="text-center mt-10 opacity-70 text-sm max-w-3xl leading-relaxed"
        >
            Join presidents, prime ministers, and global institution leaders at
            Davos as Accra Reset convenes a high-level dialogue on sovereign
            futures, global investment, health, and development.
        </footer>
    </main>
</template>

<style>
    @keyframes pulse-live {
        0% {
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
        }
        70% {
            box-shadow: 0 0 0 12px rgba(239, 68, 68, 0);
        }
        100% {
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
        }
    }

    @keyframes blink {
        0%,
        50% {
            opacity: 1;
        }
        51%,
        100% {
            opacity: 0.3;
        }
    }

    .animate-pulse-live {
        animation: pulse-live 2s infinite;
    }

    .animate-blink {
        animation: blink 1s infinite;
    }
</style>
