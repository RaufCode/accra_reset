<template>
    <section
        class="relative min-h-screen overflow-hidden bg-black pb-10 pt-5 md:py-32"
    >
        <!-- Background image -->
        <img
            src="/Addis_images/Addis-BG-anim.gif"
            alt=""
            aria-hidden="true"
            fetchpriority="high"
            decoding="async"
            class="absolute inset-0 h-full w-full object-cover"
        />

        <!-- Foreground content -->
        <div
            class="relative z-10 lg:flex min-h-screen items-center justify-center px-4 text-white w-full"
        >
            <div class="w-full">
                <!-- <div class="hidden">
                    <Navigation />
                </div> -->
                <figure class="lg:hidden h-16 w-max mx-auto mt-10 mb-10">
                    <img
                        loading="lazy"
                        src="/assets/Asset4.svg"
                        alt="logo"
                        class="w-full h-full bg-cover"
                    />
                </figure>
                <div class="text-center">
                    <h1
                        class="text-[100px] md:text-[120px] lg:text-[180px] xl:text-[200px] leading-[0.8] font-[Krohur]"
                    >
                        Addis
                    </h1>
                    <h5 class="text-2xl lg:text-5xl font-medium">RECKONING</h5>
                </div>
                <div>
                    <div
                        class="flex flex-col lg:flex-row lg:items-center justify-between max-w-6xl lg:my-20 mx-auto space-y-5 mt-10 lg:space-y-0 lg:mt-20"
                    >
                        <div class="text-2xl lg:text-2xl font-medium relative">
                            <h6>THEME: FINANCING THE SOVEREIGN TRANSITION /</h6>
                            <h6>BUILDING BORDER-FREE PROSPERITY /</h6>
                            <h6>TURNING VISION INTO PRAXIS</h6>
                        </div>
                        <div class="text-2xl lg:text-2xl font-medium relative">
                            <h6>SAT 14TH</h6>
                            <h6>FEBRUARY</h6>
                            <h6>7: 30 AM CET</h6>
                        </div>
                        <div
                            class="text-2xl lg:text-2xl font-medium relative uppercase"
                        >
                            <h6>
                                Ethiopian Skylight Hotel, <br />
                                Addis Ababa <br />
                            </h6>
                        </div>
                    </div>
                    <div class="lg:relative max-w-7xl mx-auto mt-5 md:mt-36">
                        <div
                            class="grid grid-cols-1 md:grid-cols-2 items-center gap-5 smd:gap-10 lg:gap-32 w-full font-medium"
                        >
                            <h6
                                class="uppercase mx-auto lg:mx-0 lg:ml-auto lg:text-xl"
                            >
                                in-person / online
                            </h6>
                            <NuxtLink
                                to="https://luma.com/event/evt-NDTW7Jf96Ohb54G"
                                data-luma-action="checkout"
                                data-luma-event-id="evt-NDTW7Jf96Ohb54G"
                                class="flex items-center md:gap-3 py-5 px-10 rounded-full border-2 border-white bg-transparent whitespace-nowrap lg:text-xl w-max mx-auto md:mx-0"
                            >
                                REGISTER FOR EVENT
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
                            </NuxtLink>
                        </div>
                        <NuxtLink
                            to="Addis/2026"
                            class="flex items-center md:gap-3 py-5 px-10 rounded-full border-2 border-white bg-white whitespace-nowrap hover:bg-gray-300 transition-all duration-200 text-red-600 font-medium lg:text-xl w-max mx-auto mt-20"
                        >
                            VISIT PAGE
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
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
