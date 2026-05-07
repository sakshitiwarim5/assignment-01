<script setup>
const steps = [
  {
    title: "Set up your workspace",
    step: "Step 1",
    items: [
      "Create an account or sign in with your enterprise credentials.",
      "Initialize your first project from the dashboard.",
      "Invite team members and set their permissions.",
      "(Optional) Connect your GitHub repository for automatic sync.",
    ],
  },
  {
    title: "Configure your data",
    step: "Step 2",
    items: [
      "Upload your existing documentation files.",
      "Select the AI engine that best fits your needs.",
      "Set up custom terminology and brand voice.",
      "Define automated health check parameters.",
    ],
  },
  {
    title: "Launch and Iterate",
    step: "Step 3",
    items: [
      "Publish your documentation to a public or private URL.",
      "Monitor ROI analytics and user engagement.",
      "Use AI suggestions to improve content quality.",
      "Gather feedback and iterate on your docs.",
    ],
  },
];

const currentStep = ref(0);

const nextStep = () => {
  currentStep.value = (currentStep.value + 1) % steps.length;
};

const prevStep = () => {
  currentStep.value = (currentStep.value - 1 + steps.length) % steps.length;
};
</script>

<template>
  <section class="py-3 mx-16 rounded-3xl relative overflow-hidden">
    <!-- Dark Background with Network Effect -->
    <div class="absolute inset-0 bg-[#0A0B2E]">
      <!-- Background Pattern/Image -->
      <div
        class="absolute inset-0 opacity-40 bg-[url('/quick-start-bg.png')] bg-cover bg-center"
      ></div>
      <div
        class="absolute inset-0 bg-gradient-to-b from-[#0A0B2E]/90 via-transparent to-[#0A0B2E]/90"
      ></div>
    </div>

    <div class="max-w-7xl mx-auto px-32 sm:px-48 lg:px-64 relative z-10">
      <div class="text-center mb-0">
        <h2
          class="text-4xl md:text-4xl font-black text-white mb-8 pt-6 tracking-tight"
        >
          Quick Start Guide
        </h2>

        <!-- Pagination Dots -->
        <div class="flex justify-center gap-3 mb-2">
          <button
            v-for="(_, index) in steps"
            :key="index"
            @click="currentStep = index"
            class="transition-all duration-300"
            :class="[
              currentStep === index
                ? 'w-8 h-2 bg-indigo-500 rounded-full'
                : 'w-2 h-2 bg-white/20 rounded-full hover:bg-white/40',
            ]"
          ></button>
        </div>
      </div>

      <div class="relative max-w-4xl mx-auto">
        <!-- Navigation Arrows -->
        <button
          @click="prevStep"
          class="absolute -left-16 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-white transition-colors hidden md:block"
        >
          <svg
            class="w-10 h-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          @click="nextStep"
          class="absolute -right-16 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-white transition-colors hidden md:block"
        >
          <svg
            class="w-10 h-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        <!-- Glass Card -->
        <div class="relative group">
          <!-- Card Glow -->
          <div
            class="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-[2rem] blur opacity-75 group-hover:opacity-100 transition duration-1000"
          ></div>

          <div
            class="relative bg-[#0A0B2E]/50 backdrop-blur-3xl border border-white/15 shadow-[0_35px_60px_-30px_rgba(15,23,42,0.8)] rounded-[2rem] p-10 md:p-16"
          >
            <div class="flex justify-between items-start mb-8">
              <h3 class="text-2xl md:text-3xl font-bold text-white">
                {{ steps[currentStep].title }}
              </h3>
              <span class="text-orange-400 font-bold tracking-wider text-sm">{{
                steps[currentStep].step
              }}</span>
            </div>

            <ul class="space-y-6">
              <li
                v-for="(item, i) in steps[currentStep].items"
                :key="i"
                class="flex items-start gap-4 text-white/80 text-lg leading-relaxed"
              >
                <span class="text-white/40 font-mono mt-1 text-base"
                  >{{ i + 1 }}.</span
                >
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div class="flex justify-center gap-8 mt-12 md:hidden">
          <button
            @click="prevStep"
            class="p-4 bg-white/5 rounded-full border border-white/10 text-white"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            @click="nextStep"
            class="p-4 bg-white/5 rounded-full border border-white/10 text-white"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Optional animation for step transitions */
.v-enter-active,
.v-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.v-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.v-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
