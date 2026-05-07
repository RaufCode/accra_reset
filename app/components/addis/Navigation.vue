<script setup>
    const hamburgerOpen = ref(false);
</script>
<template>
    <div class="text-white bg-transparent">
        <div>
            <div
                class="flex items-center justify-between max-w-7xl mx-auto lg:px-4 mb-20"
            >
                <figure class="hidden lg:block h-24 mb-5 w-max">
                    <img
                        src="/assets/Asset4.svg"
                        alt="Logo"
                        loading="lazy"
                        class="w-full h-full object-contain"
                    />
                </figure>
                <div
                    class="hidden lg:flex md:text-base font-medium items-center gap-2 lg:text-xl"
                >
                    <NuxtLink to="#guest" class="cursor-pointer px-4 py-2"
                        >GUESTS</NuxtLink
                    >
                    <NuxtLink to="#partners" class="cursor-pointer px-4 py-2"
                        >PARTNERS</NuxtLink
                    >
                    <NuxtLink
                        to="/Addis/2026/Agenda"
                        class="cursor-pointer px-4 py-2"
                        >AGENDA</NuxtLink
                    >
                    <NuxtLink
                        to="/Addis/2026/livestream"
                        class="cursor-pointer px-4 py-2"
                        >LIVESTREAM</NuxtLink
                    >
                    <NuxtLink
                        to="https://luma.com/event/evt-NDTW7Jf96Ohb54G"
                        data-luma-action="checkout"
                        data-luma-event-id="evt-NDTW7Jf96Ohb54G"
                        class="px-8 py-2 bg-white rounded-full text-black cursor-pointer"
                        >REGISTER</NuxtLink
                    >
                </div>
            </div>

            <div class="lg:hidden">
                <div
                    class="flex items-center justify-between text-black py-5 px-4"
                >
                    <figure class="lg:hidden h-16 mb-5 w-max">
                        <img
                            src="/assets/Asset4.svg"
                            alt="Logo"
                            loading="lazy"
                            class="w-full h-full object-contain"
                        />
                    </figure>
                    <button @click="hamburgerOpen = true">
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            class="text-white"
                        >
                            <line
                                x1="3"
                                y1="6"
                                x2="21"
                                y2="6"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                            />
                            <line
                                x1="3"
                                y1="12"
                                x2="21"
                                y2="12"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                            />
                            <line
                                x1="3"
                                y1="18"
                                x2="21"
                                y2="18"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                            />
                        </svg>
                    </button>
                </div>
                <div
                    v-if="hamburgerOpen"
                    class="lg:hidden fixed z-50 top-0 left-0 w-full font-medium flex items-center gap-2 bg-red-900 px-4 py-10"
                >
                    <div
                        class="font-medium relative flex flex-col items-center gap-2 mx-auto w-full"
                    >
                        <NuxtLink to="#guest" class="cursor-pointer px-4 py-2"
                            >GUESTS</NuxtLink
                        >
                        <NuxtLink
                            to="#partners"
                            class="cursor-pointer px-4 py-2"
                            >PARTNERS</NuxtLink
                        >
                        <NuxtLink to="" class="cursor-pointer px-4 py-2"
                            >PROGRAM</NuxtLink
                        >
                        <NuxtLink
                            to="/Addis/2026/livestream"
                            class="cursor-pointer px-4 py-2"
                            >LIVESTREAM</NuxtLink
                        >
                        <NuxtLink
                            to=""
                            class="px-8 py-2 bg-white rounded-full text-black"
                            >REGISTER</NuxtLink
                        >
                        <button
                            @click="hamburgerOpen = false"
                            class="absolute top-2 right-2"
                        >
                            <svg
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                class="text-white"
                            >
                                <line
                                    x1="4"
                                    y1="4"
                                    x2="20"
                                    y2="20"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                />
                                <line
                                    x1="20"
                                    y1="4"
                                    x2="4"
                                    y2="20"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
