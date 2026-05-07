<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { sphereAnnexItems } from './sphereAnnexData.js'

const route = useRoute()
const router = useRouter()
const isModalOpen = ref(false)

const activeSlug = computed(() => {
  const sphere = route.query.sphere
  return typeof sphere === 'string' ? sphere : null
})

const activeSphere = computed(
  () => sphereAnnexItems.find((item) => item.slug === activeSlug.value) ?? sphereAnnexItems[0],
)

function openSphere(slug) {
  router.replace({
    query: {
      ...route.query,
      sphere: slug,
    },
  })
}

function closeModal() {
  router.replace({
    query: Object.fromEntries(
      Object.entries(route.query).filter(([key]) => key !== 'sphere'),
    ),
  })
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isModalOpen.value) {
    closeModal()
  }
}

watch(
  activeSlug,
  (slug) => {
    isModalOpen.value = Boolean(slug)
    if (import.meta.client) {
      document.body.style.overflow = slug ? 'hidden' : ''
    }
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <section class="min-h-screen bg-[#09142D] px-4 py-10 font-['Montserrat'] text-white md:px-8 md:py-14">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col gap-8">
        <div class="max-w-3xl">
          <NuxtLink
            to="/what-are-we-building#sovereignty-logic"
            class="inline-flex items-center gap-3 text-sm uppercase tracking-[0.08em] text-[#C8A951] transition hover:text-white"
          >
            <span>Back to What We Are Building</span>
          </NuxtLink>

          <h1 class="mt-8 text-3xl font-bold uppercase leading-tight md:text-5xl">
            Sphere Annexes
          </h1>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            These sphere briefs sit around the Sovereign Prosperity Spheres framework. Select
            a platform to open its annex detail in a focused slide-over panel.
          </p>
        </div>

        <div class="mt-2 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <button
              v-for="item in sphereAnnexItems"
              :key="item.slug"
              type="button"
              :class="[
                'block rounded-[1.75rem] border p-5 text-left transition',
                activeSphere.slug === item.slug
                  ? 'border-[#C8A951] bg-white/10'
                  : 'border-white/10 bg-white/5 hover:border-[#C8A951]/70 hover:bg-white/8',
              ]"
              @click="openSphere(item.slug)"
            >
              <p class="text-sm uppercase tracking-[0.08em] text-[#C8A951]">
                Sphere Brief
              </p>
              <h2 class="mt-2 text-lg uppercase leading-snug md:text-xl">
                {{ item.mapTitle }}
              </h2>
              <p class="mt-4 text-sm leading-relaxed text-white/72">
                {{ item.heading }}
              </p>
            </button>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <transition name="overlay-fade">
        <button
          v-if="isModalOpen"
          type="button"
          class="fixed inset-0 z-[9998] bg-slate-950/55 backdrop-blur-sm"
          aria-label="Close annex panel"
          @click="closeModal"
        />
      </transition>

      <transition name="annex-panel">
        <aside
          v-if="isModalOpen"
          class="fixed right-0 top-0 z-[9999] flex h-dvh w-full max-w-[46rem] flex-col overflow-hidden bg-[#0E1B3E] text-white shadow-[-28px_0_80px_rgba(0,0,0,0.36)]"
          aria-label="Sphere annex panel"
        >
          <div class="flex items-center justify-between border-b border-white/10 px-5 py-5 md:px-8">
            <div class="pr-4">
              <p class="text-xs uppercase tracking-[0.24em] text-[#C8A951] md:text-sm">
                Sphere Brief
              </p>
              <h2 class="mt-2 text-lg font-semibold uppercase leading-tight md:text-2xl">
                {{ activeSphere.mapTitle }}
              </h2>
            </div>

            <button
              type="button"
              class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-2xl text-white transition hover:border-[#C8A951] hover:text-[#C8A951]"
              aria-label="Close annex panel"
              @click="closeModal"
            >
              ×
            </button>
          </div>

          <div class="overflow-y-auto px-5 py-6 md:px-8 md:py-8">
            <div class="rounded-[2rem] border border-[#C8A951]/80 bg-white/6 p-5 md:p-8">
              <p class="text-sm uppercase leading-relaxed text-[#C8A951] md:text-base">
                {{ activeSphere.heading }}
              </p>

              <div class="mt-5 space-y-5 text-base leading-relaxed text-white/90 md:text-[1.4rem]">
                <p
                  v-for="paragraph in activeSphere.body"
                  :key="paragraph"
                >
                  {{ paragraph }}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </transition>
    </Teleport>
  </section>
</template>

<style scoped>
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 220ms ease;
}

.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}

.annex-panel-enter-active,
.annex-panel-leave-active {
  transition:
    transform 260ms ease,
    opacity 260ms ease;
}

.annex-panel-enter-from,
.annex-panel-leave-to {
  opacity: 0;
  transform: translateX(32px);
}
</style>
