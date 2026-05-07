<template>
  <section class="py-24 bg-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Title -->
      <div class="text-center mb-20">
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] tracking-tight">TechniDox Overview</h2>
      </div>

      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left Content -->
        <div class="space-y-8">
          <div class="space-y-6">
            <p class="text-lg text-slate-500 font-medium leading-relaxed">
              TechniDox is an enterprise-grade knowledge infrastructure platform designed to transform how teams create, manage, and scale their documentation.
            </p>
            <p class="text-lg text-slate-500 font-medium leading-relaxed">
              By combining AI-powered insights with collaborative workflows, TechniDox ensures your organizational knowledge is always accurate, accessible, and up-to-date.
            </p>
          </div>

          <ul class="space-y-4">
            <li v-for="feature in features" :key="feature" class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {{ feature }}
            </li>
          </ul>
        </div>

        <!-- Right Content: Status Card -->
        <div class="relative group mt-8 lg:mt-0">
          <!-- Background Glow -->
          <div class="absolute -inset-4 bg-slate-100 rounded-[2.5rem] -z-10 group-hover:bg-indigo-50/50 transition-colors duration-500"></div>
          
          <div class="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 space-y-4">
            <!-- Step 1 -->
            <div class="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">1</div>
                <div>
                  <h4 class="font-bold text-slate-900">AI generates documentation</h4>
                  <p class="text-sm text-slate-400">From codebase analysis</p>
                </div>
              </div>
              <div class="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold">2</div>
                <div>
                  <h4 class="font-bold text-slate-900">Quality scoring & routing</h4>
                  <p class="text-sm text-slate-400">Confidence: 72% - Review needed</p>
                </div>
              </div>
              <span class="px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-[10px] font-bold uppercase tracking-wider">Review</span>
            </div>

            <!-- Step 3 -->
            <div class="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">3</div>
                <div>
                  <h4 class="font-bold text-slate-900">Community review</h4>
                  <p class="text-sm text-slate-400">3 contributors validated</p>
                </div>
              </div>
              <div class="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <!-- Step 4 -->
            <div class="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Published & improving</h4>
                  <p class="text-sm text-slate-400">AI learns from feedback</p>
                </div>
              </div>
              <div class="text-emerald-500">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  'AI-Powered Writing Assistant',
  'Real-time Health Analysis',
  'Enterprise Security',
  'Cross-Team Collaboration'
]
</script>