<template>
  <section class="py-24 bg-white text-center overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2
        class="text-3xl md:text-5xl font-black text-[#4338CA] mt-10 mb-6 tracking-tight"
      >
        Plans Built For Every Stage Of Growth
      </h2>

      <div class="flex flex-col items-center gap-10">
        <div class="relative w-full max-w-sm mx-auto">
          <img
            src="/pricingTag.png"
            alt="Price Tag"
            class="mx-auto w-48 md:w-64 h-auto drop-shadow-2xl"
          />
        </div>

        <button
          class="mt-4 bg-[#4338CA] hover:bg-[#3730A3] text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl shadow-indigo-100 transition-all hover:scale-105 active:scale-95"
        >
          View Subscription Details
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Keep the swing animation available if the price tag graphic is updated later */
@keyframes swing {
  0% {
    transform: rotate(-3deg);
  }
  50% {
    transform: rotate(3deg);
  }
  100% {
    transform: rotate(-3deg);
  }
}
.animate-swing {
  animation: swing 4s ease-in-out infinite;
}
</style>
