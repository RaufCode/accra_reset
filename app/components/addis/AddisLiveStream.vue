<script setup>
    useHead({
        title: "Live Stream | ACCRA RESET: ADIS RECKONING",
        meta: [
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1.0",
            },
            {
                name: "description",
                content:
                    "Live stream of ACCRA RESET: ADIS RECKONING. Defining Africa’s Sovereign Future.",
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
                ACCRA RESET: ADDIS RECKONING
            </h1>

            <p class="text-lg md:text-xl mb-4">
                <span class="font-semibold"
                    >High-Level Breakfast Convening</span
                >
            </p>

            <p class="text-sm md:text-base opacity-80 mb-6">
                Ethiopian Skylight Hotel, Addis Ababa<br />
                14 FEBRUARY 2026 · 7:30am – 9:00am (EAT)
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
                <!-- Your exact iframe -->
                <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/8lUbqaFYpFM?si=HJOF9CWbbx8AD3XF"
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
                    class="absolute top-0 left-0 w-full h-full rounded-2xl"
                ></iframe>
            </div>
        </section>

        <!-- Streaming URL -->
        <div class="mt-8 text-center">
            <p class="text-sm opacity-80 mb-1">Watch live at</p>
            <p class="text-lg font-semibold text-red-700">
                accrareset.org/ADDIS/2026/livestream
            </p>
        </div>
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
