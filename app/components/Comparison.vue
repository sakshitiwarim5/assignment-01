<template>
  <section class="py-24 bg-white relative z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <h3
          class="text-[#F59E0B] font-bold text-sm tracking-widest uppercase mb-4"
        >
          Why TechniDox
        </h3>
        <h2 class="text-4xl md:text-5xl font-black text-[#4338CA] mb-6">
          Not Just Another Documentation Tool
        </h2>
        <p
          class="max-w-3xl mx-auto text-lg text-slate-500 font-medium leading-relaxed"
        >
          Traditional tools give you a place to write. TechniDox gives you a
          system that generates, scores, validates, and continuously improves
          documentation, automatically.
        </p>
      </div>

      <!-- Table Container -->
      <div
        class="overflow-x-auto rounded-[2rem] border border-slate-100 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)]"
      >
        <table class="w-full text-left border-collapse">
          <!-- Table Header -->
          <thead>
            <tr class="bg-[#4338CA] text-white">
              <th class="py-4 px-3 sm:px-8 text-sm sm:text-xl font-bold">
                Capability
              </th>
              <th
                class="py-4 px-3 sm:px-8 text-sm sm:text-xl font-bold text-center"
              >
                TechniDox
              </th>
              <th
                class="py-4 px-3 sm:px-8 text-sm sm:text-xl font-bold text-center"
              >
                Traditional Documentation
              </th>
            </tr>
          </thead>
          <!-- Table Body -->
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="(row, index) in tableData"
              :key="index"
              class="hover:bg-slate-50/50 transition-colors"
            >
              <td
                class="py-3 px-3 sm:px-8 text-slate-700 font-semibold text-sm sm:text-lg"
              >
                {{ row.capability }}
              </td>
              <td class="py-3 px-3 sm:px-8 text-center">
                <div
                  class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-600"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </td>
              <td class="py-3 px-3 sm:px-8 text-center">
                <div
                  v-if="row.traditional"
                  class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-600"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div v-else class="text-slate-300 font-bold text-2xl">—</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
const tableData = [
  { capability: "AI-native architecture", traditional: false },
  { capability: "Confidence scoring per doc", traditional: false },
  { capability: "Multi-dimensional quality assessment", traditional: false },
  { capability: "Human-in-the-loop review workflows", traditional: false },
  { capability: "Gamified community contributions", traditional: false },
  { capability: "Real-time ROI dashboard", traditional: false },
  { capability: "ISO / SOC2 compliance reporting", traditional: false },
  { capability: "CI/CD quality gate integration", traditional: false },
  { capability: "Basic markdown editing", traditional: true },
  { capability: "Team collaboration", traditional: true },
];
</script>
