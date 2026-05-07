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
            <div class="max-w-[1400px] mx-auto font-[Halvar]">
                <!-- Mobile Logo -->
                <figure class="md:hidden h-16 mb-5 w-max">
                    <img
                        loading="lazy"
                        src="/assets/Asset4.svg"
                        alt="logo"
                        class="w-full h-full bg-cover"
                    />
                </figure>

                <div
                    class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-10 lg:gap-32"
                >
                    <!-- Title -->
                    <div>
                        <h1
                            class="text-[100px] md:text-[120px] lg:text-[180px] xl:text-[200px] leading-[0.8] font-[Krohur]"
                        >
                            THE <br />
                            DAVOS
                        </h1>
                        <h6 class="text-3xl font-normal">CONVENING</h6>
                    </div>

                    <!-- Theme & Info -->
                    <div class="text-2xl lg:text-2xl font-medium relative">
                        <div class="space-y-2 md:space-y-5 lg:space-y-3">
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
                                SKYLIGHT HOTEL <br />
                                ADDIS ABAA <br />
                            </h6>
                        </div>

                        <!-- Desktop Logo -->
                        <figure
                            class="hidden md:block h-12 lg:h-20 absolute right-0 top-0"
                        >
                            <img
                                loading="lazy"
                                src="/assets/Asset4.svg"
                                alt="logo"
                                class="w-full h-full bg-cover"
                            />
                        </figure>
                    </div>
                </div>

                <!-- Notes & Buttons -->
                <div class="lg:relative mt-5 md:mt-16">
                    <div
                        class="grid grid-cols-1 md:grid-cols-2 items-center gap-5 smd:gap-10 lg:gap-32 w-full"
                    >
                        <h6 class="uppercase">
                            kindly note exclusive access: in-person / online
                        </h6>
                        <a
                            target="_blank"
                            href="https://luma.com/event/evt-YaKJ7NQoIeliOjA"
                            class="flex items-center md:gap-3 py-5 px-10 rounded-full border-2 border-white bg-transparent whitespace-nowrap lg:text-xl w-max mx-auto md:mx-0"
                            data-luma-action="checkout"
                            data-luma-event-id="evt-YaKJ7NQoIeliOjA"
                        >
                            SECURE SEAT
                            <svg
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                class="w-7 h-7"
                                fill="currentColor"
                            >
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M9 6.75C8.58579 6.75 8.25 6.41421 8.25 6C8.25 5.58579 8.58579 5.25 9 5.25H18C18.4142 5.25 18.75 5.58579 18.75 6V15C18.75 15.4142 18.4142 15.75 18 15.75C17.5858 15.75 17.25 15.4142 17.25 15V7.81066L6.53033 18.5303C6.23744 18.8232 5.76256 18.8232 5.46967 18.5303C5.17678 18.2374 5.17678 17.7626 5.46967 17.4697L16.1893 6.75H9Z"
                                />
                            </svg>
                        </a>
                    </div>

                    <!-- Scroll Indicator -->
                    <div
                        class="mt-3 md:mt-20 lg:absolute right-0 bottom-0 cursor-pointer"
                    >
                        <a href="#scrolldown">
                            <svg
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-12 lg:h-24 text-white block mx-auto"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="0.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <path
                                    d="M12 4L12 20M12 20L18 14M12 20L6 14"
                                ></path>
                            </svg>
                            <p
                                class="text-[10px] md:text-xs lg:text-[10px] font-semibold text-center mt-3 whitespace-nowrap"
                            >
                                SCROLL DOWN TO <br />DISTINGUISHED PRINCIPALS
                            </p>
                        </a>
                    </div>
                </div>

                <!-- Live Stream & Agenda Buttons -->
                <div
                    class="flex flex-col md:flex-row items-center gap-5 w-max mx-auto lg:w-full mt-10"
                >
                    <a
                        href="./livestream/"
                        class="block mx-auto mb-5 md:mb-0 border-2 border-white hover:border-gray-300 md:mx-0 py-5 px-10 rounded-full bg-white text-blue-600 hover:bg-gray-300 transition-all duration-200 whitespace-nowrap lg:text-xl w-max"
                    >
                        WATCH LIVE STREAM
                    </a>
                    <a
                        href="./Agenda/"
                        class="block mx-auto mb-5 md:mb-0 border-2 border-white hover:border-gray-300 md:mx-0 py-5 px-10 rounded-full bg-transparent text-white transition-all duration-200 whitespace-nowrap lg:text-xl w-max"
                    >
                        SEE AGENDA
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
