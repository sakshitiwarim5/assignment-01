<template>
  <section class="py-24 bg-white relative z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-20">
        <h3 class="text-[#F59E0B] font-bold text-sm tracking-widest uppercase mb-4">AI-Native Documentation Engine</h3>
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] mb-6">AI-Native Documentation Engine</h2>
        <p class="max-w-3xl mx-auto text-lg text-slate-500 font-medium leading-relaxed">
          Three revolutionary AI engines working together to transform how teams create, validate, and scale technical documentation.
        </p>
      </div>

      <!-- Engine Cards -->
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Generator -->
        <div class="p-10 rounded-[2.5rem] bg-[#EEF2FF] border border-indigo-100 flex flex-col shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
          <div class="w-14 h-14 bg-[#4338CA] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-indigo-100">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" /></svg>
          </div>
          <h4 class="text-2xl font-black text-[#1E293B] mb-6">AI Documentation Generator</h4>
          <p class="text-slate-500 font-medium mb-8 leading-relaxed">
            Automatically converts codebases into comprehensive documentation with parameter extraction, usage examples, and multi-format export. Reduce documentation time from hours to minutes.
          </p>
          <ul class="space-y-4 mt-auto">
            <li v-for="item in ['Intelligent code analysis', 'Multi-language support', 'Export to any format']" :key="item" class="flex items-center gap-3 text-[#4338CA] font-bold text-sm">
              <div class="w-5 h-5 rounded-full border-2 border-[#4338CA] flex items-center justify-center">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Scorer -->
        <div class="p-10 rounded-[2.5rem] bg-[#FFF7ED] border border-orange-100 flex flex-col shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
          <div class="w-14 h-14 bg-[#F59E0B] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-orange-100">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h4 class="text-2xl font-black text-[#1E293B] mb-6">Documentation Quality Scorer</h4>
          <p class="text-slate-500 font-medium mb-8 leading-relaxed">
            Advanced scoring system analyzing readability, inclusivity, structure, and technical accuracy with actionable improvement recommendations and real-time quality assessment.
          </p>
          <ul class="space-y-4 mt-auto">
            <li v-for="item in ['Multi-dimensional scoring', 'Confidence indicators', 'Actionable recommendations']" :key="item" class="flex items-center gap-3 text-[#F59E0B] font-bold text-sm">
              <div class="w-5 h-5 rounded-full border-2 border-[#F59E0B] flex items-center justify-center">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Review -->
        <div class="p-10 rounded-[2.5rem] bg-[#F0FDF4] border border-emerald-100 flex flex-col shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
          <div class="w-14 h-14 bg-[#10B981] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-emerald-100">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          </div>
          <h4 class="text-2xl font-black text-[#1E293B] mb-6">Human-in-the-Loop Review</h4>
          <p class="text-slate-500 font-medium mb-8 leading-relaxed">
            Sophisticated workflow where low-confidence content automatically routes to expert reviewers. Build trust with AI-human collaboration and community validation.
          </p>
          <ul class="space-y-4 mt-auto">
            <li v-for="item in ['Smart routing system', 'Expert reviewer network', 'Quality assurance workflow']" :key="item" class="flex items-center gap-3 text-[#10B981] font-bold text-sm">
              <div class="w-5 h-5 rounded-full border-2 border-[#10B981] flex items-center justify-center">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
