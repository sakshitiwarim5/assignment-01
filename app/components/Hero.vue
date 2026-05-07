<template>
  <section class="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
    <!-- Grid background is now global in app.vue -->
    
    <!-- Hero Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 class="font-['DM_Sans'] italic font-bold text-[64px] leading-[72px] tracking-tight mb-8">
        <span class="text-[#4338CA]">Documentation that&nbsp;</span>
        <span class="text-[#F59E0B]">builds&nbsp;</span>
        <span class="text-[#64748B]">itself,</span>
        <br class="hidden md:block" />
        <span class="text-[#F59E0B]">improves&nbsp;</span>
        <span class="text-[#64748B]">itself, and proves its&nbsp;</span>
        <span class="text-[#F59E0B]">value</span>
      </h1>

      <p class="max-w-4xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed mb-12">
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
      <div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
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

    <!-- Floating Background Elements -->
    <!-- Left Card -->
    <div class="absolute left-[-2%] top-[30%] hidden xl:block w-72 p-6 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(79,70,229,0.1)] border border-white transform -rotate-6 animate-pulse-slow">
       <div class="w-12 h-12 rounded-2xl bg-indigo-50 mb-6 flex items-center justify-center">
          <div class="w-6 h-6 rounded-full border-2 border-indigo-200"></div>
       </div>
       <div class="space-y-3 mb-8">
         <div class="h-2 w-3/4 bg-slate-100 rounded-full"></div>
         <div class="h-2 w-full bg-slate-100 rounded-full"></div>
         <div class="h-2 w-1/2 bg-slate-100 rounded-full"></div>
       </div>
       <div class="w-full h-12 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-sm">Send</div>
    </div>

    <!-- Right Card -->
    <div class="absolute right-[-2%] top-[25%] hidden xl:block w-80 p-8 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(79,70,229,0.1)] border border-white transform rotate-3 animate-pulse-slow" style="animation-delay: -2s;">
       <div class="flex gap-2 mb-8">
         <div class="w-2 h-2 rounded-full bg-slate-200"></div>
         <div class="w-2 h-2 rounded-full bg-slate-200"></div>
         <div class="w-2 h-2 rounded-full bg-slate-200"></div>
       </div>
       <div class="space-y-3 mb-10">
         <div class="h-2 w-full bg-slate-50 rounded-full"></div>
         <div class="h-2 w-full bg-slate-50 rounded-full"></div>
         <div class="h-2 w-3/4 bg-slate-50 rounded-full"></div>
       </div>
       <div class="flex items-end gap-3 h-20">
         <div class="w-1/4 h-[40%] bg-indigo-50 rounded-lg"></div>
         <div class="w-1/4 h-[100%] bg-indigo-100 rounded-lg"></div>
         <div class="w-1/4 h-[60%] bg-indigo-50 rounded-lg"></div>
         <div class="w-1/4 h-[80%] bg-indigo-50 rounded-lg"></div>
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
