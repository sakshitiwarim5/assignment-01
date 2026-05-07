<script setup>
const steps = [
  {
    title: 'Set up your workspace',
    step: 'Step 1',
    items: [
      'Create an account or sign in with your enterprise credentials.',
      'Initialize your first project from the dashboard.',
      'Invite team members and set their permissions.',
      '(Optional) Connect your GitHub repository for automatic sync.'
    ]
  },
  {
    title: 'Configure your data',
    step: 'Step 2',
    items: [
      'Upload your existing documentation files.',
      'Select the AI engine that best fits your needs.',
      'Set up custom terminology and brand voice.',
      'Define automated health check parameters.'
    ]
  },
  {
    title: 'Launch and Iterate',
    step: 'Step 3',
    items: [
      'Publish your documentation to a public or private URL.',
      'Monitor ROI analytics and user engagement.',
      'Use AI suggestions to improve content quality.',
      'Gather feedback and iterate on your docs.'
    ]
  }
]

const currentStep = ref(0)
const nextStep = () => { currentStep.value = (currentStep.value + 1) % steps.length }
const prevStep = () => { currentStep.value = (currentStep.value - 1 + steps.length) % steps.length }
</script>

<template>
  <section class="py-10 px-4 sm:px-8 lg:px-14">
    <div class="relative rounded-2xl overflow-hidden" style="background-color: #080C20;">
      <!-- Network pattern -->
      <div class="absolute inset-0 bg-[url('/quick-start-bg.png')] bg-cover bg-center opacity-100"></div>
      <!-- Dark overlay to reduce network visibility -->
      <div class="absolute inset-0" style="background-color: rgba(8,12,32,0.70);"></div>
      <!-- Right side fade to dark -->
      <div class="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#050810]" style="opacity:0.90;"></div>

      <div class="relative z-10 py-14 px-6 sm:px-10">

        <!-- Title -->
        <h2 class="text-4xl md:text-[2.75rem] font-bold text-white text-center tracking-tight mb-6">
          Quick Start Guide
        </h2>

        <!-- Pagination Dots -->
        <div class="flex justify-center items-center gap-2 mb-10">
          <button
            v-for="(_, index) in steps"
            :key="index"
            @click="currentStep = index"
            class="transition-all duration-300 rounded-full"
            :class="currentStep === index
              ? 'w-9 h-[10px] bg-indigo-500'
              : 'w-[10px] h-[10px] bg-transparent border border-white/40 hover:border-white/70'"
          ></button>
        </div>

        <!-- Slider row -->
        <div class="flex items-center gap-4 max-w-4xl mx-auto">

          <!-- Left Arrow -->
          <button
            @click="prevStep"
            class="flex-shrink-0 w-6 sm:w-10 h-6 sm:h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors text-2xl sm:text-4xl leading-none"
          >
            ‹
          </button>

          <!-- Card -->
          <div class="flex-1 rounded-xl p-7" style="background-color: #141828; border: 1px solid rgba(255,255,255,0.15);">
            <div class="flex justify-between items-start mb-5">
              <h3 class="text-xl font-semibold text-white">{{ steps[currentStep].title }}</h3>
              <span class="text-amber-400 font-bold text-sm flex-shrink-0 ml-4">{{ steps[currentStep].step }}</span>
            </div>
            <ol class="space-y-2.5">
              <li
                v-for="(item, i) in steps[currentStep].items"
                :key="i"
                class="text-white/70 text-[15px] leading-relaxed"
              >
                {{ i + 1 }}. {{ item }}
              </li>
            </ol>
          </div>

          <!-- Right Arrow -->
          <button
            @click="nextStep"
            class="flex-shrink-0 w-6 sm:w-10 h-6 sm:h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors text-2xl sm:text-4xl leading-none"
          >
            ›
          </button>

        </div>
      </div>
    </div>
  </section>
</template>