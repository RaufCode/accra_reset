<script setup>
import resetLogo from '~/assets/Asset4.svg'

const navigationLinks = [
  { label: 'The Accra Reset', href: '/the-accra-reset' },
  { label: 'Why Now', href: '/why-now' },
  { label: 'What We Are Building', href: '/what-are-we-building' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'The Journey', href: '/the-journey' },
  { label: 'Governance and Partners', href: '/governance-and-partners' },
]

const documentLinks = [
  { label: 'The Accra Reset Charter' },
  { label: 'Davos Concept Note', href: '/DAVOS/2026' },
  { label: 'Addis Reckoning Concept Note', href: '/Addis/2026' },
  { label: 'UNGA Briefing Note' },
]

const socialLinks = [
  {
    label: 'X',
    href: 'https://x.com/AccraReset',
    ariaLabel: 'Accra Reset on X',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    ariaLabel: 'Accra Reset on LinkedIn',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com',
    ariaLabel: 'Accra Reset on YouTube',
  },
]
</script>

<template>
  <footer class="bg-[#0D1B3E] px-4 py-16 text-[#F5F5F5] md:px-8 md:py-20 lg:px-10">
    <div class="mx-auto max-w-7xl">
      <div class="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 md:gap-10 lg:grid-cols-[220px_minmax(0,1fr)_280px_280px] lg:gap-12 lg:items-start">
        <div class="flex justify-center md:justify-start lg:justify-start">
          <img
            :src="resetLogo"
            alt="Accra Reset logo"
            class="h-auto w-[9.5rem] object-contain md:w-[11rem]"
          />
        </div>

        <div class="mx-auto max-w-[28rem] text-center md:mx-0 md:text-left">
          <p class="footer-kicker">Accra Reset</p>
          <p class="mt-4 footer-copy">The Chancery Of The Accra Reset</p>
          <p class="footer-copy">Accra, Republic Of Ghana.</p>
          <p class="mt-6 footer-copy text-white/78">
            A Head-of-State-led initiative to rebuild global development cooperation around
            practical sovereignty, execution capacity, and shared prosperity.
          </p>
        </div>

        <nav class="text-center md:text-left" aria-label="Footer navigation">
          <p class="footer-kicker">Pages</p>
          <ul class="mt-5 space-y-4">
            <li v-for="item in navigationLinks" :key="item.label">
              <NuxtLink :to="item.href" class="footer-link">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="mx-auto flex max-w-[18rem] flex-col items-center text-center md:items-start md:text-left lg:mx-0 lg:items-center lg:text-center">
          <p class="footer-kicker">Documents & Contact</p>
          <ul class="mt-5 space-y-4">
            <li v-for="item in documentLinks" :key="item.label">
              <NuxtLink v-if="item.href" :to="item.href" class="footer-link">
                {{ item.label }}
              </NuxtLink>
              <span v-else class="footer-link">{{ item.label }}</span>
            </li>
          </ul>
          <a
            href="mailto:chancery@accrareset.org"
            class="mt-5 inline-block max-w-[18rem] text-base leading-6 text-[#F5F5F5] transition-opacity duration-200 hover:opacity-70"
          >
            Contact The Chancery: chancery@accrareset.org
          </a>

          <div class="mt-8 flex flex-col items-center gap-4">
            <span class="text-sm font-medium uppercase tracking-[0.14em] text-white/72">
              @AccraReset
            </span>

            <div class="flex flex-wrap items-center justify-center gap-4">
              <a
                v-for="item in socialLinks"
                :key="item.label"
                :href="item.href"
                :aria-label="item.ariaLabel"
                class="social-link"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  v-if="item.label === 'X'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4L20 20M20 4L4 20"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                  />
                </svg>

                <svg
                  v-else-if="item.label === 'LinkedIn'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7 9V19M7 5.5C6.44772 5.5 6 5.94772 6 6.5C6 7.05228 6.44772 7.5 7 7.5C7.55228 7.5 8 7.05228 8 6.5C8 5.94772 7.55228 5.5 7 5.5ZM11.5 19V13.5C11.5 11.8431 12.8431 10.5 14.5 10.5C16.1569 10.5 17.5 11.8431 17.5 13.5V19M11.5 19V9.5M17.5 19V9.5M11.5 13.5V9.5"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>

                <svg
                  v-else
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="3.5"
                    y="5"
                    width="17"
                    height="14"
                    rx="4"
                    stroke="currentColor"
                    stroke-width="1.8"
                  />
                  <path d="M10 9L15.5 12L10 15V9Z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="mx-auto mt-10 max-w-[34rem] text-center text-sm leading-6 text-[#F5F5F5]/78 md:text-base">
        <p>&copy; 2026 The Chancery of the Accra Reset. Hosted by the Republic of Ghana.</p>
        <div class="mt-3 flex items-center justify-center gap-4">
          <span>Privacy</span>
          <span>Accessibility</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-kicker {
  color: #c8a951;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.footer-copy {
  color: #f5f5f5;
  font-size: 1rem;
  line-height: 1.55;
}

.footer-link {
  color: #f5f5f5;
  font-size: 1rem;
  line-height: 1.45;
  text-decoration: none;
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.footer-link:hover,
.footer-link:focus-visible {
  opacity: 0.72;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  color: #f5f5f5;
  transition:
    opacity 180ms ease,
    transform 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease;
}

.social-link:hover,
.social-link:focus-visible {
  opacity: 1;
  transform: translateY(-1px);
  border-color: rgba(200, 169, 81, 0.9);
  background: rgba(200, 169, 81, 0.1);
}

@media (max-width: 767px) {
  .footer-copy,
  .footer-link {
    font-size: 0.96rem;
  }
}
</style>
