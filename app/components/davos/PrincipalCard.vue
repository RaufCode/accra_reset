<template>
    <div>
        <figure class="h-[500px] bg-white mb-5">
            <img
                :src="img"
                alt=""
                loading="lazy"
                class="w-full h-full object-cover"
            />
        </figure>
        <h1 class="text-2xl md:text-3xl">{{ name }}</h1>
        <p>{{ title }}</p>
    </div>
</template>

<script setup>
    defineProps({
        img: String,
        name: String,
        title: String,
    });
</script>
