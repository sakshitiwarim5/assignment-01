<template>
  <section class="py-24 bg-white relative z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <h3
          class="text-[#F59E0B] font-bold text-sm tracking-widest uppercase mb-4"
        >
          ROI & Analytics
        </h3>
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] mb-6">
          Enterprise-Grade ROI And Analytics
        </h2>
        <p
          class="max-w-3xl mx-auto text-lg text-slate-500 font-medium leading-relaxed"
        >
          The first documentation platform with measurable business impact.
          Track time saved, productivity gains, and documentation health in
          real-time.
        </p>
      </div>

      <!-- Dashboard Container -->
      <div
        class="relative p-8 md:p-12 rounded-[3rem] overflow-hidden shadow-2xl border border-white/10"
        style="
          background-image: url(&quot;/pricing.png&quot;);
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        "
      >
        <!-- Vibrant Glass Overlay -->
        <div class="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-md"></div>

        <div class="relative z-10">
          <!-- Dashboard Header -->
          <div
            class="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8 sm:mb-12"
          >
            <div>
              <h4 class="text-2xl font-bold text-white mb-2">
                Executive ROI Dashboard
              </h4>
              <p class="text-slate-400 font-medium">
                Real-time documentation impact metrics
              </p>
            </div>
            <div
              class="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10"
            >
              <div
                class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
              ></div>
              <span
                class="text-[10px] font-black text-emerald-500 uppercase tracking-widest"
                >Live Data</span
              >
            </div>
          </div>

          <!-- Top Row Metrics -->
          <div
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <div
              v-for="metric in topMetrics"
              :key="metric.label"
              class="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              style="
                background-image: url(&quot;/pricing.png&quot;);
                background-attachment: fixed;
                background-size: cover;
              "
            >
              <div class="flex items-center gap-3 text-slate-400 mb-4">
                <div v-html="metric.icon" class="w-5 h-5"></div>
                <span class="text-xs font-bold uppercase tracking-wider">{{
                  metric.label
                }}</span>
              </div>
              <div class="text-3xl font-black text-white mb-2">
                {{ metric.value }}
              </div>
              <div
                class="text-xs font-bold"
                :class="
                  metric.trend.startsWith('↑')
                    ? 'text-emerald-400'
                    : 'text-emerald-400'
                "
              >
                {{ metric.trend }}
                <span class="text-slate-500 ml-1">{{ metric.sub }}</span>
              </div>
            </div>
          </div>

          <!-- Bottom Row Metrics -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Health Card -->
            <div
              class="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              style="
                background-image: url(&quot;/pricing.png&quot;);
                background-attachment: fixed;
                background-size: cover;
              "
            >
              <div class="flex justify-between items-center mb-6">
                <span
                  class="text-xs font-bold text-slate-400 uppercase tracking-wider"
                  >Documentation Health</span
                >
                <svg
                  class="w-5 h-5 text-emerald-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <div class="text-3xl font-black text-white mb-4">
                94<span class="text-lg text-slate-500 ml-1">/100</span>
              </div>
              <div class="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  class="h-full w-[94%] bg-gradient-to-r from-emerald-500 to-indigo-500"
                ></div>
              </div>
            </div>

            <!-- Compliance Card -->
            <div
              class="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              style="
                background-image: url(&quot;/pricing.png&quot;);
                background-attachment: fixed;
                background-size: cover;
              "
            >
              <div class="flex justify-between items-center mb-6">
                <span
                  class="text-xs font-bold text-slate-400 uppercase tracking-wider"
                  >Support Tickets</span
                >
                <svg
                  class="w-5 h-5 text-emerald-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <div class="flex items-baseline gap-2 text-white mb-2">
                <span class="text-3xl font-black">98%</span>
                <span
                  class="text-xs font-black text-emerald-400 uppercase tracking-tighter leading-none"
                  >ISO/<br />SOC2</span
                >
              </div>
              <div
                class="flex items-center gap-2 text-xs font-bold text-emerald-400/80"
              >
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  />
                </svg>
                Audit ready
              </div>
            </div>

            <!-- Contributors Card -->
            <div
              class="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              style="
                background-image: url(&quot;/pricing.png&quot;);
                background-attachment: fixed;
                background-size: cover;
              "
            >
              <div class="flex justify-between items-center mb-6">
                <span
                  class="text-xs font-bold text-slate-400 uppercase tracking-wider"
                  >Active Contributors</span
                >
                <svg
                  class="w-5 h-5 text-indigo-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div class="text-3xl font-black text-white mb-4">143</div>
              <div class="flex -space-x-2">
                <div
                  v-for="i in 5"
                  :key="i"
                  class="w-8 h-8 rounded-full border-2 border-[#0F172A] bg-slate-800 flex items-center justify-center overflow-hidden"
                >
                  <div
                    class="w-full h-full bg-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-400"
                  >
                    {{ ["JD", "AS", "MK", "LR", "TW"][i - 1] }}
                  </div>
                </div>
                <div
                  class="w-8 h-8 rounded-full border-2 border-[#0F172A] bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white"
                >
                  +8
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const topMetrics = [
  {
    label: "Time Saved",
    value: "847h",
    trend: "↑ 23%",
    sub: "this month",
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
  },
  {
    label: "Productivity Gain",
    value: "+34%",
    trend: "↑ 12%",
    sub: "vs baseline",
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>',
  },
  {
    label: "Support Tickets",
    value: "-42%",
    trend: "↓ 156",
    sub: "tickets/month",
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>',
  },
  {
    label: "Onboarding Speed",
    value: "3.2d",
    trend: "↓ 64%",
    sub: "faster",
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
  },
];
</script>
