<script setup lang="ts">
defineProps<{
  rationale: string
}>()
</script>

<template>
  <section class="section-wrap-tight">
    <div class="page-shell">
      <div class="outline-card p-7 md:p-10">
        <p class="eyebrow">Design Rationale</p>
        <p class="mt-4 max-w-4xl body-copy-dark">
          {{ rationale }}
        </p>
      </div>
    </div>
  </section>
</template>
