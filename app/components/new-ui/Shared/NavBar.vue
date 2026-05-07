<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import resetLogo from '~/assets/Asset4.svg'

const props = defineProps({
  activePage: String,
  variant: {
    type: String,
    default: 'default'
  },
  showJoinButton: Boolean,
  joinHref: {
    type: String,
    default: 'mailto:chancery@accrareset.org?subject=Join%20the%20Reset'
  }
})

const navigations = [
  { key:'the-accra-reset', name:'The Accra Reset', link:'/the-accra-reset' },
  { key:'why-now', name:'Why Now', link:'/why-now' },
  { key:'what-are-we-building', name:'What We Are Building', link:'/what-are-we-building' },
  { key:'how-it-works', name:'How It Works', link:'/how-it-works' },
  { key:'the-journey', name:'The Journey', link:'/the-journey' },
  { key:'governance-and-partners', name:'Governance & Partners', link:'/governance-and-partners' },
]

const isScrolled = ref(false)
const isDrawerOpen = ref(false)

const headerClass = computed(() =>
isScrolled.value
? 'bg-[#0C1635] shadow-[0_18px_60px_rgba(0,0,0,.22)] backdrop-blur-xl'
: 'bg-[#0C1635] shadow-[0_8px_32px_rgba(0,0,0,.12)] backdrop-blur-xl lg:bg-transparent lg:shadow-none'
)

const isActive = key => props.activePage === key

const handleScroll = () => {
isScrolled.value = window.scrollY > 24
}

const handleResize = () => {
if(window.innerWidth >= 1024){
isDrawerOpen.value = false
}
}

const handleKeydown = (e)=>{
if(e.key === 'Escape'){
isDrawerOpen.value=false
}
}

watch(isDrawerOpen,(open)=>{
if(import.meta.client){
document.body.style.overflow = open ? 'hidden' : ''
}
})

onMounted(()=>{
handleScroll()
window.addEventListener('scroll',handleScroll,{passive:true})
window.addEventListener('resize',handleResize)
window.addEventListener('keydown',handleKeydown)
})

onBeforeUnmount(()=>{
document.body.style.overflow=''
window.removeEventListener('scroll',handleScroll)
window.removeEventListener('resize',handleResize)
window.removeEventListener('keydown',handleKeydown)
})
</script>

<template>
<header class="font-['Montserrat']"
:class="[
'fixed top-0 inset-x-0 z-50 px-4 py-4 transition-all duration-300 md:px-6',
headerClass
]"
>
<div class="mx-auto max-w-7xl flex items-center justify-between px-4 py-3">

<NuxtLink to="/" class="flex items-center gap-3 text-white">
<img
:src="resetLogo"
alt="Accra Reset"
class="h-11 md:h-12 w-auto"
/>
</NuxtLink>

<nav class="hidden lg:flex items-center gap-4">
<NuxtLink
v-for="item in navigations"
:key="item.key"
:to="item.link"
:class="['nav-link', isActive(item.key) && 'is-active']"
>
{{ item.name }}
</NuxtLink>
</nav>

<a
v-if="showJoinButton"
:href="joinHref"
class="join-link hidden lg:inline-flex"
>
Join the Reset
</a>

<button
class="inline-flex h-12 w-12 items-center justify-center text-white lg:hidden"
@click="isDrawerOpen=true"
aria-label="Open menu"
>
<span class="menu-icon">
<span/>
<span/>
<span/>
</span>
</button>

</div>
</header>

<Teleport to="body">

<transition name="overlay-fade">
<button
v-if="isDrawerOpen"
type="button"
class="fixed inset-0 z-[9998] bg-slate-950/35 backdrop-blur-xl supports-[backdrop-filter]:bg-slate-950/45 lg:hidden"
@click="isDrawerOpen=false"
aria-label="Close menu"
/>
</transition>

<transition name="drawer-slide">
<aside
v-if="isDrawerOpen"
class="fixed top-0 left-0 z-[9999] h-dvh w-[86vw] max-w-[24rem] overflow-y-auto bg-black px-5 pb-8 pt-5 text-white shadow-[0_24px_70px_rgba(0,0,0,.75)] lg:hidden font-['Montserrat']"
aria-label="Mobile navigation drawer">

<div class="mb-8 flex items-center justify-between font-['Montserrat']">
<NuxtLink to="/" @click="isDrawerOpen=false">
<img
:src="resetLogo"
alt="Accra Reset logo"
class="h-10 w-auto"
/>
</NuxtLink>

<button
type="button"
class="inline-flex h-11 w-11 items-center justify-center text-2xl text-white"
@click="isDrawerOpen=false"
>
×
</button>
</div>

<nav class="flex flex-col gap-3">
<NuxtLink
v-for="item in navigations"
:key="`${item.key}-mobile`"
:to="item.link"
:class="[
'drawer-link',
isActive(item.key) ? 'drawer-link-active' : ''
]"
@click="isDrawerOpen=false"
>
{{ item.name }}
</NuxtLink>
</nav>

<a
v-if="props.showJoinButton"
:href="props.joinHref"
class="mt-6 inline-flex w-max rounded-2xl border border-[#C8A951] px-4 py-3 text-sm uppercase tracking-[0.08em] text-[#C8A951]"
>
Join the Reset
</a>

</aside>
</transition>

</Teleport>
</template>

<style scoped>
.nav-link{
display:inline-flex;
position:relative;
padding:.6rem .15rem;
color:rgba(255,255,255,.82);
text-decoration:none;
transition:.2s;
}

.nav-link::after{
content:"";
position:absolute;
left:0;
right:0;
bottom:0;
height:2px;
background:#c8a951;
transform:scaleX(0);
transition:.2s;
}

.nav-link:hover,
.nav-link.is-active{
color:#fff;
}

.nav-link.is-active::after{
transform:scaleX(1);
}

.drawer-link{
display:block;
padding:.95rem 0;
border-bottom:1px solid rgba(255,255,255,.08);
color:#fff;
text-decoration:none;
transition:.2s;
}

.drawer-link:hover{
transform:translateX(4px);
}

.drawer-link-active{
color:#c8a951;
}

.join-link{
padding:.55rem .95rem;
border:1px solid #c8a951;
border-radius:999px;
color:#c8a951;
text-decoration:none;
}

.menu-icon{
display:flex;
flex-direction:column;
gap:.26rem;
}

.menu-icon span{
display:block;
width:1.2rem;
height:2px;
background:white;
border-radius:999px;
}

.overlay-fade-enter-active,
.overlay-fade-leave-active{
transition:opacity .25s ease;
}

.overlay-fade-enter-from,
.overlay-fade-leave-to{
opacity:0;
}

.drawer-slide-enter-active,
.drawer-slide-leave-active{
transition:transform .3s ease;
}

.drawer-slide-enter-from,
.drawer-slide-leave-to{
transform:translateX(-100%);
}
</style>
