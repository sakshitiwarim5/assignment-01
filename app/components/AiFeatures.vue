<template>
  <section class="py-24 bg-white relative z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row items-center gap-16">
        <!-- Left Content -->
        <div class="lg:w-1/3">
          <h2 class="text-4xl font-black text-[#4338CA] mb-6">AI-Powered Features</h2>
          <p class="text-lg text-slate-500 font-medium leading-relaxed">
            TechniDox leverages advanced machine learning to automate the tedious parts of documentation.
          </p>
        </div>

        <!-- Right Cards -->
        <div class="lg:w-2/3 flex flex-col md:flex-row gap-6">
          <!-- Card 1: Clarity Engine -->
          <div class="flex-1 p-8 bg-white border border-slate-100 rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.06)] transition-all">
            <div class="flex items-center gap-4 mb-6">
              <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h4 class="text-xl font-bold text-slate-900">Clarity Engine</h4>
            </div>
            <p class="text-slate-500 font-medium leading-relaxed">
              Automatically analyzes your text for readability, technical accuracy, and tone consistency.
            </p>
          </div>

          <!-- Card 2: Smart Sync -->
          <div class="flex-1 p-8 bg-[#4338CA] rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(67,56,202,0.3)] border border-indigo-400 transform hover:scale-[1.02] transition-all">
            <div class="flex items-center gap-4 mb-6">
              <div class="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-indigo-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h4 class="text-xl font-bold text-white">Smart Sync</h4>
            </div>
            <p class="text-indigo-100 font-medium leading-relaxed">
              Keeps your docs in sync with your codebase by automatically detecting changes in GitHub repositories.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
