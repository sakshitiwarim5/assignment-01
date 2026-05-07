<template>
  <nav class="fixed top-0 left-0 w-full z-[100] transition-all duration-500 h-[70px] lg:h-[110px]"
       :class="[isScrolled || currentView === 'pricing' ? 'bg-white/80 backdrop-blur-xl border-b border-indigo-50 shadow-sm' : 'bg-transparent']">
    <div class="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-16 xl:px-[120px] h-full grid grid-cols-3 items-center">
        <!-- Logo -->
        <div class="flex items-center justify-start">
          <img src="/logo.png" alt="TechniDox Logo" class="h-8 lg:h-12 w-auto object-contain" />
        </div>
        
        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center justify-center gap-10">
          <button @click="setView('home')" :class="[currentView === 'home' ? 'text-[#4338CA]' : 'text-[#64748B] hover:text-[#4338CA]']" class="font-bold text-sm transition-colors whitespace-nowrap">Home</button>
          <button @click="setView('about')" :class="[currentView === 'about' ? 'text-[#4338CA]' : 'text-[#64748B] hover:text-[#4338CA]']" class="font-bold text-sm transition-colors whitespace-nowrap">About Us</button>
          <button @click="setView('docs')" :class="[currentView === 'docs' ? 'text-[#4338CA]' : 'text-[#64748B] hover:text-[#4338CA]']" class="font-bold text-sm transition-colors whitespace-nowrap">Docs</button>
          <button @click="setView('pricing')" :class="[currentView === 'pricing' ? 'text-[#4338CA]' : 'text-[#64748B] hover:text-[#4338CA]']" class="font-bold text-sm transition-colors whitespace-nowrap">Pricing</button>
        </div>

        <!-- CTA & Mobile Toggle -->
        <div class="flex items-center justify-end">
          <button class="hidden md:block bg-[#4338CA] hover:bg-[#3730A3] text-white px-7 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-200 active:scale-95 whitespace-nowrap">
            Get Started
          </button>
          
          <button @click="isMenuOpen = !isMenuOpen" class="md:hidden text-[#4338CA]">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-[-20px] opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-[-20px] opacity-0"
    >
      <div v-if="isMenuOpen" class="md:hidden border-b border-indigo-50 shadow-xl bg-white/95 backdrop-blur-lg">
        <div class="px-4 pt-2 pb-6 space-y-4 text-center">
          <button @click="setView('home'); isMenuOpen = false" class="block w-full text-center font-bold text-xl" :class="[currentView === 'home' ? 'text-[#4338CA]' : 'text-[#64748B]']">Home</button>
          <button @click="setView('about'); isMenuOpen = false" class="block w-full text-center font-bold text-xl" :class="[currentView === 'about' ? 'text-[#4338CA]' : 'text-[#64748B]']">About Us</button>
          <button @click="setView('docs'); isMenuOpen = false" class="block w-full text-center font-bold text-xl" :class="[currentView === 'docs' ? 'text-[#4338CA]' : 'text-[#64748B]']">Docs</button>
          <button @click="setView('pricing'); isMenuOpen = false" class="block w-full text-center font-bold text-xl" :class="[currentView === 'pricing' ? 'text-[#4338CA]' : 'text-[#64748B]']">Pricing</button>
          <button class="w-full bg-[#4338CA] text-white px-6 py-4 rounded-xl font-bold text-lg">
            Get Started
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useNavigation } from '~/composables/useNavigation'

const { currentView, setView } = useNavigation()
const isScrolled = ref(false)
const isMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>