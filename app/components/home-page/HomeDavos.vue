<template>
    <section class="relative min-h-screen bg-black overflow-hidden">
        <!-- Background image -->
        <img
            src="/images/UI-BG.jpg"
            alt=""
            aria-hidden="true"
            fetchpriority="high"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover"
        />

        <!-- Content -->
        <div
            class="relative z-10 px-4 py-4 md:py-0 text-white flex items-center justify-center min-h-screen"
        >
            <div class="max-w-[1400px] mx-auto font-[Halvar] w-full">
                <!-- Mobile logo -->
                <figure class="md:hidden h-16 mb-5 w-max">
                    <img
                        src="/assets/Asset4.svg"
                        alt="Logo"
                        loading="lazy"
                        class="w-full h-full object-contain"
                    />
                </figure>

                <!-- Main grid -->
                <div
                    class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-32"
                >
                    <!-- Left -->
                    <div>
                        <h1
                            class="text-[100px] md:text-[120px] lg:text-[180px] xl:text-[200px] leading-[0.8] font-[Krohur]"
                        >
                            THE <br />
                            DAVOS
                        </h1>
                        <h6 class="text-3xl font-normal">CONVENING</h6>
                    </div>

                    <!-- Right -->
                    <div class="text-2xl font-medium relative">
                        <div class="space-y-3 md:space-y-5">
                            <h6>
                                THEME: DEFINING <br />
                                THE SOVEREIGN <br />
                                FUTURE
                            </h6>

                            <h6>
                                THURS. 22ND <br />
                                JANUARY <br />
                                2:30PM CET
                            </h6>

                            <h6>
                                STEIGENBERGER <br />
                                ICON GRANDHOTEL <br />
                                BELVÉDÈRE
                            </h6>
                        </div>

                        <!-- Desktop logo -->
                        <figure
                            class="hidden md:block h-12 lg:h-20 absolute right-0 top-0"
                        >
                            <img
                                src="/assets/Asset4.svg"
                                alt="Logo"
                                loading="lazy"
                                class="w-full h-full object-contain"
                            />
                        </figure>
                    </div>
                </div>

                <!-- CTA row -->
                <div
                    class="mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-2 items-center gap-6 lg:gap-32"
                >
                    <h6 class="uppercase text-sm md:text-base">
                        Kindly note exclusive access: in-person / online
                    </h6>

                    <a
                        href="https://luma.com/event/evt-YaKJ7NQoIeliOjA"
                        target="_blank"
                        rel="noopener"
                        class="flex items-center gap-3 py-5 px-10 rounded-full border-2 border-white bg-transparent whitespace-nowrap lg:text-xl w-max mx-auto md:mx-0"
                    >
                        SECURE SEAT
                        <svg
                            viewBox="0 0 24 24"
                            class="w-7 h-7"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M9 6.75H17.25V15a.75.75 0 001.5 0V6a.75.75 0 00-.75-.75H9a.75.75 0 000 1.5Zm7.189-.439L5.47 17.47a.75.75 0 101.06 1.06L17.25 7.81V6.75h-1.061Z"
                            />
                        </svg>
                    </a>
                </div>

                <!-- Bottom actions -->
                <div
                    class="flex flex-col md:flex-row items-center gap-5 w-max mx-auto lg:w-full mt-10"
                >
                    <a
                        href="/DAVOS/2026/livestream/"
                        class="border-2 border-white py-5 px-10 rounded-full bg-white text-blue-600 hover:bg-gray-200 transition whitespace-nowrap lg:text-xl"
                    >
                        WATCH LIVE STREAM
                    </a>

                    <a
                        href="/DAVOS/2026/agenda/"
                        class="border-2 border-white py-5 px-10 rounded-full bg-transparent text-white hover:bg-white hover:text-black transition whitespace-nowrap lg:text-xl"
                    >
                        SEE AGENDA
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
