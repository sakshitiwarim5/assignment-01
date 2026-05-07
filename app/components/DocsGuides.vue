<template>
  <section class="py-24 bg-[#F8F9FF] relative z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] mb-6">Documentation & Guides</h2>
        <p class="max-w-3xl mx-auto text-lg text-slate-500 font-medium leading-relaxed">
          Everything you need to know about building, managing, and scaling your knowledge base with TechniDox.
        </p>
      </div>

      <!-- Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Card 1: Getting Started -->
        <div class="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" /></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2">Getting Started</h4>
          <p class="text-slate-500 font-medium mb-8 text-sm leading-relaxed">Learn the basics and set up your account in minutes.</p>
          <ul class="space-y-4">
            <li v-for="item in ['Quick Start Guide', 'Account Setup', 'Creating Your First Doc', 'Project Organization']" :key="item" class="flex items-center gap-3 text-slate-600 text-sm font-semibold">
              <div class="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
                <svg class="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Card 2: Core Features -->
        <div class="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2">Core Features</h4>
          <p class="text-slate-500 font-medium mb-8 text-sm leading-relaxed">Master the fundamental tools for documentation management.</p>
          <ul class="space-y-4">
            <li v-for="item in ['Document Editor', 'Version Control', 'Templates Library', 'Search & Navigation']" :key="item" class="flex items-center gap-3 text-slate-600 text-sm font-semibold">
              <div class="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
                <svg class="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Card 3: AI Capabilities -->
        <div class="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2">AI Capabilities</h4>
          <p class="text-slate-500 font-medium mb-8 text-sm leading-relaxed">Harness the power of AI to automate and improve your docs.</p>
          <ul class="space-y-4">
            <li v-for="item in ['AI Writing Assistant', 'Health Analysis', 'Automated Summaries', 'Smart Suggestions']" :key="item" class="flex items-center gap-3 text-slate-600 text-sm font-semibold">
              <div class="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
                <svg class="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Card 4: Collaboration -->
        <div class="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2">Collaboration</h4>
          <p class="text-slate-500 font-medium mb-8 text-sm leading-relaxed">Work together effectively with your team.</p>
          <ul class="space-y-4">
            <li v-for="item in ['Sharing & Permissions', 'Comments & Feedback', 'Mentorship System', 'Community Hub']" :key="item" class="flex items-center gap-3 text-slate-600 text-sm font-semibold">
              <div class="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
                <svg class="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Card 5: Integrations -->
        <div class="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2">Integrations</h4>
          <p class="text-slate-500 font-medium mb-8 text-sm leading-relaxed">Connect TechniDox with your existing workflow.</p>
          <ul class="space-y-4">
            <li v-for="item in ['GitHub Sync', 'API Access', 'Webhook Setup', 'Slack Integration']" :key="item" class="flex items-center gap-3 text-slate-600 text-sm font-semibold">
              <div class="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
                <svg class="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Card 6: Enterprise (Highlighted) -->
        <div class="p-8 rounded-[2rem] bg-[#4338CA] shadow-[0_40px_80px_-15px_rgba(67,56,202,0.3)] border border-indigo-400 transform hover:scale-[1.02] transition-all">
          <div class="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white mb-6">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
          </div>
          <h4 class="text-xl font-bold text-white mb-2">Enterprise</h4>
          <p class="text-indigo-100 font-medium mb-8 text-sm leading-relaxed">Advanced tools for large organizations.</p>
          <ul class="space-y-4">
            <li v-for="item in ['Team Management', 'Company Analytics', 'SSO & Security', 'Billing & Usage']" :key="item" class="flex items-center gap-3 text-white text-sm font-semibold">
              <div class="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center">
                <svg class="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
