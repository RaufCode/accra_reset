<script setup>
import { journeyEventBySlug } from '~/components/new-ui/sovereignty-logic/journeyData.js'

const route = useRoute()
const slug = String(route.params.slug || '')
const event = journeyEventBySlug[slug]

if (!event) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Journey entry not found',
  })
}
</script>

<template>
  <div class="new-ui-theme">
    <SovereigntyLogicHero />
    <JourneyDetail :event="event" />
    <UpcomingMilestonesCarousel />
    <FooterSection />
  </div>
</template>
