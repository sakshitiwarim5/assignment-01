<template>
  <section class="py-24 bg-white relative z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <h3 class="text-[#F59E0B] font-bold text-sm tracking-widest uppercase mb-4">Use Cases</h3>
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] mb-6">Built For Every Team That Ships Code.</h2>
        <p class="max-w-3xl mx-auto text-lg text-slate-500 font-medium leading-relaxed">
          Whether you're a solo OSS maintainer or a 10,000-person enterprise, TechniDox adapts to how your team creates and maintains documentation.
        </p>
      </div>

      <!-- Grid -->
      <div class="grid md:grid-cols-2 gap-8">
        <!-- Card 1: Open Source -->
        <div class="p-10 rounded-[2rem] border border-slate-100 bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
            </div>
            <div>
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Open Source Teams</div>
              <h4 class="text-2xl font-bold text-slate-900">Ship docs as fast as you ship code</h4>
            </div>
          </div>
          <p class="text-slate-500 font-medium mb-8 leading-relaxed">
            Democratize contributions with micro-tasks, voice input, and mentorship matching. Keep your community engaged with gamification that makes documentation feel like progress, not chores.
          </p>
          <ul class="space-y-4">
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              78% less burden on maintainers
            </li>
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Non-technical contributors via micro-tasks
            </li>
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Gamified streaks keep contributors returning
            </li>
          </ul>
        </div>

        <!-- Card 2: Engineering Enablement -->
        <div class="p-10 rounded-[2rem] border border-slate-100 bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <div>
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Engineering Enablement</div>
              <h4 class="text-2xl font-bold text-slate-900">Onboard developers 2.3x faster</h4>
            </div>
          </div>
          <p class="text-slate-500 font-medium mb-8 leading-relaxed">
            Connect your CI/CD pipeline to TechniDox and auto-generate docs on every merge. Quality gates catch regressions before they reach production. Developers self-serve answers instead of interrupting colleagues.
          </p>
          <ul class="space-y-4">
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              CI/CD quality gates prevent doc regressions
            </li>
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Auto-generated docs on every merge
            </li>
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              34% fewer "how do I..." interruptions
            </li>
          </ul>
        </div>

        <!-- Card 3: Platform Teams -->
        <div class="p-10 rounded-[2rem] border border-slate-100 bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <div>
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Platform Teams</div>
              <h4 class="text-2xl font-bold text-slate-900">Documentation that scales with your APIs</h4>
            </div>
          </div>
          <p class="text-slate-500 font-medium mb-8 leading-relaxed">
            Generate API reference docs, SDK guides, and integration playbooks automatically from your codebase. Keep them in sync with confidence scoring that flags drift before your customers notice.
          </p>
          <ul class="space-y-4">
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Auto-synced API reference on every deploy
            </li>
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Multi-format export: OpenAPI, MDX, HTML
            </li>
            <li class="flex items-center gap-3 text-slate-600 font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-indigo-100 flex items-center justify-center">
                <svg class="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Confidence alerts flag doc drift in real time
            </li>
          </ul>
        </div>

        <!-- Card 4: Enterprise (Highlighted) -->
        <div class="p-10 rounded-[2rem] bg-[#4338CA] shadow-[0_40px_80px_-15px_rgba(67,56,202,0.3)] transform hover:scale-[1.02] transition-all border border-indigo-400">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <div class="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1">Enterprise Documentation</div>
              <h4 class="text-2xl font-bold text-white">Documentation your auditors will approve</h4>
            </div>
          </div>
          <p class="text-indigo-100 font-medium mb-8 leading-relaxed">
            Meet ISO, SOC2, and internal compliance requirements with automated audit trails, version control, and executive dashboards. Show documentation ROI to the C-suite with numbers that matter.
          </p>
          <ul class="space-y-4">
            <li class="flex items-center gap-3 text-white font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-white/20 flex items-center justify-center">
                <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              ISO 27001 & SOC2 compliance reporting
            </li>
            <li class="flex items-center gap-3 text-white font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-white/20 flex items-center justify-center">
                <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Full audit trail for every doc change
            </li>
            <li class="flex items-center gap-3 text-white font-semibold">
              <div class="w-5 h-5 rounded-full border-2 border-white/20 flex items-center justify-center">
                <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              Executive ROI dashboards out of the box
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
