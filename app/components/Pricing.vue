<template>
  <section class="py-32 relative z-10 overflow-hidden text-white" 
           style="background-image: url('/pricing.png'); background-size: cover; background-position: center; background-repeat: no-repeat;">
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-20">
        <h2 class="text-4xl md:text-5xl font-black mb-6">Plans Built For Every Stage Of Growth</h2>
      </div>

      <!-- Pricing Cards -->
      <div class="grid lg:grid-cols-3 gap-8 items-stretch">
        <!-- Standard -->
        <div class="p-6 sm:p-10 rounded-3xl border border-white/20 bg-white/5 backdrop-blur-2xl flex flex-col transition-all hover:border-white/30 hover:bg-white/10 group" 
             style="background-image: url('/pricing.png'); background-attachment: fixed; background-size: cover;">
          <div class="mb-8">
            <div class="w-10 h-10 text-emerald-400 mb-6">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 class="text-xl font-bold mb-4">Standard</h3>
            <div class="flex items-baseline gap-1">
              <span class="text-4xl font-black">$499</span>
              <span class="text-slate-400 font-medium">/month</span>
            </div>
          </div>
          <div class="w-full h-px bg-white/10 mb-8"></div>
          <ul class="space-y-4 mb-12 flex-grow">
            <li v-for="item in ['AI Documentation Assistant', 'Team Collaboration', 'Basic Analytics', '5GB Storage', 'Email Support', 'Standard Templates', 'Public API Access']" :key="item" class="flex items-center gap-3 text-slate-300 font-medium text-sm">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              {{ item }}
            </li>
          </ul>
          <button class="w-full py-4 border border-white/20 rounded-xl font-bold text-sm hover:bg-white/5 transition-all">Get Started</button>
        </div>

        <!-- Enhanced (Popular) -->
        <div class="p-6 sm:p-10 rounded-3xl border border-indigo-400/40 bg-white/5 backdrop-blur-2xl flex flex-col relative shadow-2xl shadow-indigo-500/5 transition-all hover:bg-white/10"
             style="background-image: url('/pricing.png'); background-attachment: fixed; background-size: cover;">
          <div class="absolute top-8 right-8 bg-amber-500/20 border border-amber-500/30 text-amber-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Popular</div>
          <div class="mb-8">
            <div class="w-10 h-10 text-emerald-400 mb-6">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            </div>
            <h3 class="text-xl font-bold mb-4">Enhanced</h3>
            <div class="flex items-baseline gap-1">
              <span class="text-4xl font-black text-amber-400">$1,499</span>
              <span class="text-slate-400 font-medium">/month</span>
            </div>
          </div>
          <div class="w-full h-px bg-white/10 mb-8"></div>
          <ul class="space-y-4 mb-12 flex-grow">
            <li v-for="item in ['Everything in Starter', 'Advanced AI Features', 'SSO Integration', 'Advanced Analytics', '50GB Storage', 'Priority Support', 'Custom Branding']" :key="item" class="flex items-center gap-3 text-slate-100 font-medium text-sm">
              <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              {{ item }}
            </li>
          </ul>
          <button class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-900/40 transition-all">Get Started</button>
        </div>

        <!-- Enterprise -->
        <div class="p-6 sm:p-10 rounded-3xl border border-white/20 bg-white/5 backdrop-blur-2xl flex flex-col transition-all hover:border-white/30 hover:bg-white/10 group"
             style="background-image: url('/pricing.png'); background-attachment: fixed; background-size: cover;">
          <div class="mb-8">
            <div class="w-10 h-10 text-emerald-400 mb-6">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <h3 class="text-xl font-bold mb-4">Enterprise</h3>
            <div class="flex items-baseline gap-1">
              <span class="text-4xl font-black">Contact Us</span>
            </div>
          </div>
          <div class="w-full h-px bg-white/10 mb-8"></div>
          <ul class="space-y-4 mb-12 flex-grow">
            <li v-for="item in ['Everything in Growth', 'Custom Integration', 'Dedicated Support', 'Custom AI Training', 'Unlimited Storage', '24/7 Premium Support', 'SLA Guarantee']" :key="item" class="flex items-center gap-3 text-slate-300 font-medium text-sm">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              {{ item }}
            </li>
          </ul>
          <button class="w-full py-4 border border-white/20 rounded-xl font-bold text-sm hover:bg-white/5 transition-all">Get Started</button>
        </div>
      </div>
    </div>
  </section>
</template>