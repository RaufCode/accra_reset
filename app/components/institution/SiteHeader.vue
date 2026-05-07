<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import resetLogo from '~/assets/Asset4.svg'

const route = useRoute()
const isOpen = ref(false)
const { navigation } = useAccraContent()

const activePath = computed(() => route.path)

const isActive = (to: string) =>
  activePath.value === to || (to !== '/' && activePath.value.startsWith(`${to}/`))

const syncScrollLock = (locked: boolean) => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = locked ? 'hidden' : ''
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  },
)

watch(isOpen, (open) => {
  syncScrollLock(open)
})

onBeforeUnmount(() => {
  syncScrollLock(false)
})
</script>

<template>
  <div>
    <header class="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-ink-950/80 backdrop-blur-xl">
      <div class="page-shell-wide">
        <div class="flex min-h-22 items-center justify-between gap-6 py-5">
          <NuxtLink to="/" class="flex min-w-0 items-center text-paper-50">
            <img
              :src="resetLogo"
              alt="Accra Reset logo"
              class="h-12 w-auto object-contain md:h-14"
            >
          </NuxtLink>

          <nav class="hidden items-center gap-5 xl:flex" aria-label="Primary">
            <NuxtLink
              v-for="item in navigation"
              :key="item.to"
              :to="item.to"
              :class="['nav-link', isActive(item.to) && 'nav-link-active']"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <div class="hidden items-center gap-3 xl:flex">
            <a class="btn-primary" href="mailto:chancery@accrareset.org?subject=Join%20the%20Reset">
              Join the Reset
            </a>
          </div>

          <button
            type="button"
            class="inline-flex h-12 w-12 items-center justify-center text-paper-50 xl:hidden"
            :aria-expanded="isOpen"
            aria-controls="mobile-menu"
            aria-label="Toggle navigation"
            @click="isOpen = !isOpen"
          >
            <span class="sr-only">Menu</span>
            <div class="space-y-1.5">
              <span class="block h-0.5 w-5 bg-current" />
              <span class="block h-0.5 w-5 bg-current" />
              <span class="block h-0.5 w-5 bg-current" />
            </div>
          </button>
        </div>
      </div>

      <Teleport to="body">
        <Transition
          enter-active-class="transition-opacity duration-300 ease-out"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
          leave-active-class="transition-opacity duration-200 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div
            v-if="isOpen"
            class="fixed inset-0 z-[70] xl:hidden"
            aria-hidden="true"
          >
            <button
              type="button"
              class="absolute inset-0 bg-ink-950/78 backdrop-blur-[2px]"
              aria-label="Close navigation"
              @click="isOpen = false"
            />
            <Transition
              appear
              enter-active-class="transition-transform duration-300 ease-out"
              enter-from-class="-translate-x-full"
              enter-to-class="translate-x-0"
              leave-active-class="transition-transform duration-200 ease-in"
              leave-from-class="translate-x-0"
              leave-to-class="-translate-x-full"
            >
              <aside
                id="mobile-menu"
                class="absolute left-0 top-0 h-dvh w-[86vw] max-w-[24rem] border-r border-white/10 bg-ink-950 shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
              >
                <div class="flex h-full flex-col overflow-y-auto px-5 pb-8 pt-6">
                <div class="mb-8 flex items-center justify-between gap-4">
                    <div class="flex min-w-0 items-center">
                      <img
                        :src="resetLogo"
                        alt="Accra Reset logo"
                        class="h-11 w-auto object-contain"
                      >
                    </div>
                    <button
                      type="button"
                      class="inline-flex h-11 w-11 items-center justify-center text-paper-50"
                      aria-label="Close navigation"
                      @click="isOpen = false"
                    >
                      <span class="text-xl leading-none">×</span>
                    </button>
                  </div>

                  <nav class="grid gap-4" aria-label="Mobile">
                    <NuxtLink
                      v-for="item in navigation"
                      :key="item.to"
                      :to="item.to"
                      :class="[
                        'rounded-2xl border px-4 py-3 text-[0.72rem] uppercase tracking-[0.14em] whitespace-nowrap',
                        isActive(item.to)
                          ? 'border-gold-500/35 bg-gold-500/10 text-paper-50'
                          : 'border-white/8 bg-white/3 text-paper-50/72',
                      ]"
                    >
                      {{ item.label }}
                    </NuxtLink>
                  </nav>

                  <a
                    class="btn-primary mt-6 w-full"
                    href="mailto:chancery@accrareset.org?subject=Join%20the%20Reset"
                  >
                    Join the Reset
                  </a>
                </div>
              </aside>
            </Transition>
          </div>
        </Transition>
      </Teleport>
    </header>

    <div class="min-h-22 py-5" aria-hidden="true" />
  </div>
</template>
