<template>
  <section class="py-24 relative z-10 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-20">
        <h3 class="text-[#F59E0B] font-bold text-sm tracking-widest uppercase mb-4">AI-Native Documentation Engine</h3>
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] mb-6">Community-Driven Improvement At Scale</h2>
        <p class="max-w-3xl mx-auto text-lg text-slate-500 font-medium leading-relaxed">
          Democratize documentation contributions with gamified workflows, micro-tasks, mentorship matching, and peer validation systems that keep contributors engaged long-term.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left: Feature List -->
        <div class="space-y-12">
          <!-- Item 1 -->
          <div class="flex gap-6 group">
            <div class="flex-shrink-0 w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 transition-all group-hover:scale-110 group-hover:bg-indigo-100">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h4 class="text-lg sm:text-xl font-bold text-slate-900 mb-2">Gamified Contributions</h4>
              <p class="text-slate-500 font-medium leading-relaxed">
                Streak tracking, impact badges, and achievement systems that reward quality contributions and retain community members.
              </p>
            </div>
          </div>

          <!-- Item 2 -->
          <div class="flex gap-6 group">
            <div class="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 transition-all group-hover:scale-110 group-hover:bg-amber-100">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 class="text-lg sm:text-xl font-bold text-slate-900 mb-2">Micro-Contribution Architecture</h4>
              <p class="text-slate-500 font-medium leading-relaxed">
                Complex tasks broken into 5-10 minute contributions, making open source accessible to everyone regardless of time or expertise.
              </p>
            </div>
          </div>

          <!-- Item 3 -->
          <div class="flex gap-6 group">
            <div class="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 transition-all group-hover:scale-110 group-hover:bg-emerald-100">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h4 class="text-lg sm:text-xl font-bold text-slate-900 mb-2">Mentorship Matching</h4>
              <p class="text-slate-500 font-medium leading-relaxed">
                AI-powered pairing of experienced contributors with newcomers, fostering knowledge transfer and building stronger communities.
              </p>
            </div>
          </div>

          <!-- Item 4 -->
          <div class="flex gap-6 group">
            <div class="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 transition-all group-hover:scale-110 group-hover:bg-purple-100">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 class="text-lg sm:text-xl font-bold text-slate-900 mb-2">Peer Validation Network</h4>
              <p class="text-slate-500 font-medium leading-relaxed">
                Accept, edit, and reject workflows that improve AI models over time through community-driven quality signals.
              </p>
            </div>
          </div>
        </div>

        <!-- Right: Workflow Card -->
        <div class="relative mt-8 lg:mt-0">
          <div class="bg-white p-8 rounded-[2.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.08)] border border-slate-100">
            <div class="space-y-4">
              <!-- Step 1 -->
              <div class="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div class="flex items-center gap-4">
                  <div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">1</div>
                  <div>
                    <div class="text-slate-900 font-bold">AI generates documentation</div>
                    <div class="text-slate-400 text-sm font-medium">From codebase analysis</div>
                  </div>
                </div>
                <div class="w-5 h-5 text-emerald-500">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>

              <!-- Step 2 -->
              <div class="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div class="flex items-center gap-4">
                  <div class="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-600">2</div>
                  <div>
                    <div class="text-slate-900 font-bold">Quality scoring & routing</div>
                    <div class="text-slate-400 text-sm font-medium">Confidence: 72% - Review needed</div>
                  </div>
                </div>
                <div class="px-2 py-1 bg-amber-100 rounded text-[10px] font-bold text-amber-700 uppercase tracking-tighter">Review</div>
              </div>

              <!-- Step 3 -->
              <div class="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div class="flex items-center gap-4">
                  <div class="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-600">3</div>
                  <div>
                    <div class="text-slate-900 font-bold">Community review</div>
                    <div class="text-slate-400 text-sm font-medium">3 contributors validated</div>
                  </div>
                </div>
                <div class="w-5 h-5 text-emerald-500">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>

              <!-- Step 4 -->
              <div class="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div class="flex items-center gap-4">
                  <div class="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold text-white">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <div class="text-slate-900 font-bold">Published & improving</div>
                    <div class="text-slate-400 text-sm font-medium">AI learns from feedback</div>
                  </div>
                </div>
                <div class="w-5 h-5 text-amber-400">
                  <svg fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Decorative Background Element -->
          <div class="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -z-10 opacity-60"></div>
        </div>
      </div>
    </div>
  </section>
</template>