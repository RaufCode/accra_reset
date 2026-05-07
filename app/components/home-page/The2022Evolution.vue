<template>
    <section class="relative min-h-[50vh] bg-black overflow-hidden py-10">
        <!-- Base background image -->
        <!-- <div
                    class="absolute inset-0 bg-[url('/svg/evolutinbgjpg')] bg-cover bg-center bg-no-repeat"
                ></div> -->

        <!-- Blend / overlay image-->
        <div
            class="absolute inset-0 bg-[url('/assets/images/asminimum.jpg')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-screen"
        ></div>

        <!-- Optional dark wash for readability -->
        <div class="absolute inset-0 bg-black/40"></div>

        <!-- Content -->
        <div class="relative z-10 min-h-[50vh] flex items-center text-white">
            <div class="max-w-7xl mx-auto w-full px-4">
                <div
                    class="md:flex md:flex-row items-center justify-between gap-10"
                >
                    <div class="space-y-3 lg:space-y-5">
                        <h1 class="text-3xl lg:text-6xl font-normal">
                            22ND JANUARY
                        </h1>
                        <h1 class="text-3xl lg:text-6xl font-normal mb-10">
                            EVOLUTION
                        </h1>
                        <!-- <button
                            class="cursor-pointer px-6 py-2 w-full border bg-transparent border-gray-700 rounded-full text-base hover:bg-white hover:text-black transition"
                        >
                            Click to read more
                        </button> -->
                    </div>
                    <div
                        class="grid grid-cols-1 gap-10 lg:gap-20 mt-10 md:mt-0"
                    >
                        <button
                            class="relative px-3 py-2 rounded-full text-white font-medium overflow-hidden text-left"
                        >
                            <!-- Gradient border layer -->
                            <span
                                class="absolute inset-0 rounded-full p-[1px]"
                                style="
                                    background: linear-gradient(
                                        to right,
                                        rgba(255, 255, 255, 1),
                                        rgba(255, 255, 255, 0.15),
                                        rgba(255, 255, 255, 0)
                                    );
                                "
                            >
                                <span
                                    class="block w-full h-full rounded-full bg-black"
                                ></span>
                            </span>

                            <!-- Text -->
                            <span
                                class="relative z-10 text-lg uppercase inline-flex items-center gap-4"
                            >
                                Prosperity Sphere Deep Dives
                                <!-- <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 13 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 0V2H9.59L0 11.59L1.41 13L11 3.41V12H13V0H1Z"
                                        fill="#4FC8F4"
                                    />
                                </svg> -->
                            </span>
                        </button>

                        <button
                            class="relative px-3 py-2 rounded-full text-white font-medium overflow-hidden text-left"
                        >
                            <span
                                class="absolute inset-0 rounded-full p-[1px]"
                                style="
                                    background: linear-gradient(
                                        to right,
                                        rgba(255, 255, 255, 1),
                                        rgba(255, 255, 255, 0.15),
                                        rgba(255, 255, 255, 0)
                                    );
                                "
                            >
                                <span
                                    class="block w-full h-full rounded-full bg-black"
                                ></span>
                            </span>

                            <span
                                class="relative z-10 text-lg uppercase inline-flex items-center gap-4"
                            >
                                Oslo Dialogues Pages
                                <!-- <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 13 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 0V2H9.59L0 11.59L1.41 13L11 3.41V12H13V0H1Z"
                                        fill="#4FC8F4"
                                    />
                                </svg> -->
                            </span>
                        </button>

                        <button
                            class="relative px-3 py-2 rounded-full text-white font-medium overflow-hidden text-left"
                        >
                            <span
                                class="absolute inset-0 rounded-full p-[1px]"
                                style="
                                    background: linear-gradient(
                                        to right,
                                        rgba(255, 255, 255, 1),
                                        rgba(255, 255, 255, 0.15),
                                        rgba(255, 255, 255, 0)
                                    );
                                "
                            >
                                <span
                                    class="block w-full h-full rounded-full bg-black"
                                ></span>
                            </span>

                            <span
                                class="relative z-10 text-base uppercase inline-flex items-center gap-4"
                            >
                                College Of Advisors Nomination portal
                                <!-- <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 13 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 0V2H9.59L0 11.59L1.41 13L11 3.41V12H13V0H1Z"
                                        fill="#4FC8F4"
                                    />
                                </svg> -->
                            </span>
                        </button>

                        <button
                            class="relative px-3 py-2 rounded-full text-white font-medium overflow-hidden text-left"
                        >
                            <span
                                class="absolute inset-0 rounded-full p-[1px]"
                                style="
                                    background: linear-gradient(
                                        to right,
                                        rgba(255, 255, 255, 1),
                                        rgba(255, 255, 255, 0.15),
                                        rgba(255, 255, 255, 0)
                                    );
                                "
                            >
                                <span
                                    class="block w-full h-full rounded-full bg-black"
                                ></span>
                            </span>

                            <span
                                class="relative z-10 text-lg uppercase inline-flex items-center gap-4"
                            >
                                Event Outcome Notes
                                <!-- <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 13 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 0V2H9.59L0 11.59L1.41 13L11 3.41V12H13V0H1Z"
                                        fill="#4FC8F4"
                                    />
                                </svg> -->
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
