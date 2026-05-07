<script setup>
    import { ref, computed } from "vue";

    const activeTab = ref("presidents");

    const tabs = [
        { key: "presidents", label: "Presidents" },
        { key: "au", label: "AU / Ex-presidents" },
        { key: "ceos", label: "CEOs / Directors" },
    ];

    const guests = {
        presidents: [
            {
                name: "H.E JOHN DRAMANI MAHAMA",
                title: "PRESIDENT OF GHANA",
                image: "/Addis_images/1.png",
            },
            {
                name: "H.E. Faure Essozimna Gnassingbé",
                title: "PRESIDENT OF THE COUNCIL OF MINISTERS OF TOGO",
                image: "/Addis_images/16.png",
            },
            {
                name: "H.E FELIX TSHISEKEDI",
                title: "PRESIDENT OF DR CONGO",
                image: "/Addis_images/3.png",
            },
        ],
        au: [
            {
                name: "H.E. Mahmoud Ali Youssouf",
                title: "Chairman of African Union",
                image: "/Addis_images/14.png",
            },
            {
                name: "H.E. Amma Twum-Amoah",
                title: "Commissioner of African Union (HHS)",
                image: "/Addis_images/12.png",
            },
            {
                name: "H.E. Francisca Tatchouop Belobe",
                title: "Commissioner of african union (ETTIM)",
                image: "/Addis_images/13.png",
            },
            {
                name: "H.E. OLUSEGUN OBASANJO",
                title: "Former President of Nigeria",
                image: "/Addis_images/15.png",
            },
        ],
        ceos: [
            {
                name: "Dr. George Elombi",
                title: "Chairman of Afreximbank",
                image: "/Addis_images/6.png",
            },
            {
                name: "Thierno-Habib Hann",
                title: "CEO, Shelter Afrique Development Bank",
                image: "/Addis_images/11.png",
            },
            {
                name: "H.E. Abdullah KH Almusaibeeh",
                title: "President, BADEA",
                image: "/Addis_images/5.png",
            },
            {
                name: "Lesley Ndlovu",
                title: "CEO, Africa Risk Capacity Limited",
                image: "/Addis_images/8.png",
            },
            {
                name: "Jules Ngankam",
                title: "Group CEO, African Guarantee Fund",
                image: "/Addis_images/10.png",
            },
            {
                name: "Mamadou Biteye",
                title: "Executive Secretary, Africa Capacity Building Foundation",
                image: "/Addis_images/7.png",
            },
            {
                name: "Ahmadou Abdoulaye Diallo",
                title: "Managing Director, African Solidarity Fund",
                image: "/Addis_images/4.png",
            },
            {
                name: "Ngueto Tiraïna Yambaye",
                title: "Director General, African Guarantee and Economic Cooperation Fund ",
                image: "/Addis_images/9.png",
            },
        ],
    };

    const activeGuests = computed(() => guests[activeTab.value]);
</script>

<template>
    <section id="guest" class="py-10 lg:py-24 px-4 bg-white text-black">
        <div class="max-w-7xl mx-auto">
            <!-- Headings -->
            <h2 class="text-3xl lg:text-6xl font-medium uppercase text-center">
                Distinguished
            </h2>
            <h2 class="text-3xl lg:text-6xl font-medium uppercase text-center">
                Guests
            </h2>

            <!-- Tabs -->
            <div
                class="mt-10 lg:mt-16 max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5"
            >
                <button
                    v-for="tab in tabs"
                    :key="tab.key"
                    @click="activeTab = tab.key"
                    class="text-xl lg:text-2xl font-medium uppercase pb-5 cursor-pointer border-b-2 transition"
                    :class="
                        activeTab === tab.key
                            ? 'border-black'
                            : 'border-transparent'
                    "
                >
                    {{ tab.label }}
                </button>
            </div>

            <!-- Guests -->
            <div
                class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mt-10 max-w-4xl mx-auto pt-10"
            >
                <div
                    v-for="(guest, index) in activeGuests"
                    :key="index"
                    class="max-w-[70%] md:max-w-full mx-auto"
                >
                    <figure
                        class="bg-[url('/Addis_images/img_bg.jpg')] bg-cover h-96 rounded-t-full rounded-b-full w-full overflow-hidden shadow-2xl shadow-gray-400"
                    >
                        <img
                            :src="guest.image"
                            :alt="guest.name"
                            class="h-full w-full object-cover"
                        />
                    </figure>

                    <h1
                        class="text-xl font-medium text-center mt-10 lg:mt-16 uppercase"
                    >
                        {{ guest.name }}
                    </h1>
                    <p class="text-lg text-center uppercase">
                        {{ guest.title }}
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>
