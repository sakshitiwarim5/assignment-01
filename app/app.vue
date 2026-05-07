<template>
  <div class="min-h-screen bg-[#FDFDFF] selection:bg-indigo-100 selection:text-indigo-900 relative">
    <!-- Global Grid Background -->
    <div class="fixed inset-0 z-0 pointer-events-none" 
         style="background-image: url('/hero-bg.png'); background-repeat: repeat;">
    </div>
    
    <!-- Decorative Radial Glow -->
    <div class="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_0%,#FDFDFF_100%)] opacity-60"></div>

    <Navbar />
    <main class="relative z-10 min-h-screen">
      <template v-if="currentView === 'home'">
        <Hero />
        <Overview />
        <AiEngine />
        <Features />
        <UseCases />
        <Comparison />
        <AiFeatures />
        <RoiAnalytics />
        <QuickStart />
        <DocsGuides />
        <Pricing />
        <CTA />
      </template>

      <template v-else-if="currentView === 'about'">
      
        <Features />
        <UseCases />
        <AiFeatures />
      </template>

      <template v-else-if="currentView === 'docs'">
       
        <Comparison />
        <DocsGuides />
        <QuickStart />
      </template>

      <template v-else-if="currentView === 'pricing'">
        <PricingOverview />
        <Pricing />
      </template>

      <Footer />
    </main>
  </div>
</template>

<script setup>
import { useNavigation } from '~/composables/useNavigation'
const { currentView } = useNavigation()
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@1,700&family=Inter:wght@400;500;600;700;800;900&display=swap');

body {
  font-family: 'Inter', sans-serif;
  color: #1E293B;
  margin: 0;
  -webkit-font-smoothing: antialiased;
}

html {
  scroll-behavior: smooth;
}
</style>
