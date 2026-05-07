<script setup>
    const items = [
        "Fiscal stress in aid systems limits global response capacity.",
        "Fragmentation of multilateral institutions weakens coordination.",
        "Security–economics convergence increases risk and complexity.",
        "Incremental reform cannot meet today’s challenges.",
        "Sovereignty has re-emerged as the decisive variable.",
    ];
</script>

<template>
    <section class="min-h-[50vh] bg-white py-10">
        <div
            id="down"
            class="relative max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 px-4 gap-10 text-center text-sm uppercase text-gray-700 overflow-hidden"
        >
            <div v-for="(item, index) in items" :key="index">
                <svg
                    width="58"
                    height="58"
                    viewBox="0 0 58 58"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="block mx-auto"
                >
                    <path
                        d="M0 57.5383L7.57144 50.0085V23.9347H13.1194V44.4913L20.6909 36.962V16.4092H0.00386973L0 57.5383Z"
                        fill="black"
                        fill-opacity="0.4"
                    />
                    <path
                        d="M41.3782 36.9814H23.38L15.8279 44.4916V44.5108H33.8106V50.028H10.2606L2.7085 57.5385V57.5573L41.3782 57.5535V36.9814Z"
                        fill="black"
                        fill-opacity="0.4"
                    />
                    <path
                        d="M57.8787 2.67383L50.3111 10.1993V21.9301H38.5148L30.9473 29.4556H57.8787V2.67383Z"
                        fill="black"
                        fill-opacity="0.4"
                    />
                    <path
                        d="M28.2583 29.4364L35.8259 21.9109V7.52551H50.2917L57.8593 0H28.2583V29.4364Z"
                        fill="black"
                        fill-opacity="0.4"
                    />
                </svg>

                <p class="mt-5">
                    {{ item }}
                </p>
            </div>
        </div>

        <div class="w-full max-w-7xl mx-auto mt-10">
            <div class="bg-blue-900 p-8 text-center rounded-[30px] mx-4">
                <h2
                    class="text-2xl md:text-4xl text-white uppercase font-medium mx-auto max-w-[350px]"
                >
                    The Systemic Inflection Point
                </h2>

                <p class="text-gray-200 mt-5 normal-case mx-auto max-w-[350px]">
                    The breakdown of current global development disruption
                </p>
            </div>
        </div>
    </section>
</template>
