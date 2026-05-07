<template>
  <section class="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
    <!-- Grid background is now global in app.vue -->

    <!-- Left Decorative Images (DecorativeElements1 on top, Container2 behind/below) -->
    <img src="/Container2.png" alt="" aria-hidden="true" class="hidden lg:block absolute left-[-35px] top-[32%] w-[300px] pointer-events-none select-none z-[1] rotate-[-8deg]" />
    <img src="/DecorativeElements1.png" alt="" aria-hidden="true" class="hidden lg:block absolute left-[10px] top-[20%] w-[280px] pointer-events-none select-none z-[2]" />

    <!-- Right Decorative Images (overlapping) -->
    <img src="/DecorativeElements3.png" alt="" aria-hidden="true" class="hidden lg:block absolute right-[10px] top-[20%] w-[300px] pointer-events-none select-none z-[2]" />
    <img src="/DecorativeElements4.png" alt="" aria-hidden="true" class="hidden lg:block absolute right-[-35px] top-[32%] w-[280px] pointer-events-none select-none z-[1] rotate-[8deg]" />

    <!-- Hero Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 class="font-['DM_Sans'] italic font-bold text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[48px] lg:leading-[58px] tracking-tight mb-6">
        <span class="text-[#4338CA]">Documentation that&nbsp;</span>
        <span class="text-[#F59E0B]">builds&nbsp;</span>
        <span class="text-[#64748B]">itself,</span>
        <br class="hidden md:block" />
        <span class="text-[#F59E0B]">improves&nbsp;</span>
        <span class="text-[#64748B]">itself, and proves its&nbsp;</span>
        <span class="text-[#F59E0B]">value</span>
      </h1>

      <p class="max-w-3xl mx-auto text-sm md:text-base text-slate-500 font-medium leading-relaxed mb-10">
        AI-native platform that generates documentation from code, scores quality in real-time, 
        routes low confidence content to expert review, and delivers measurable ROI for enterprise teams.
      </p>

      <!-- Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
        <button class="w-full sm:w-auto bg-[#4338CA] hover:bg-[#3730A3] text-white px-10 py-5 rounded-xl font-bold text-lg shadow-2xl shadow-indigo-200 transition-all flex items-center justify-center gap-2 group">
          Book a Demo
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button class="w-full sm:w-auto border-2 border-indigo-100 hover:border-indigo-200 text-indigo-900 px-10 py-5 rounded-xl font-bold text-lg transition-all bg-white/50 backdrop-blur-sm">
          Join Enterprise Waitlist
        </button>
      </div>

      <!-- Feature List -->
      <div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:gap-y-6">
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span class="text-indigo-900/80 font-semibold tracking-tight text-lg">AI-generated docs in minutes</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span class="text-indigo-900/80 font-semibold tracking-tight text-lg">Confidence scoring built in</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span class="text-indigo-900/80 font-semibold tracking-tight text-lg">Enterprise-grade compliance</span>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
@keyframes pulse-slow {
  0%, 100% { transform: translateY(0) rotate(var(--tw-rotate)); }
  50% { transform: translateY(-20px) rotate(var(--tw-rotate)); }
}
.animate-pulse-slow {
  animation: pulse-slow 8s infinite ease-in-out;
}

h1 span {
  display: inline-block;
}
</style>