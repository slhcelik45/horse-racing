<template>
  <header class="bg-slate-900 text-white shadow-2xl sticky top-0 z-50 border-b border-slate-700">
    <div class="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
      <div class="flex items-center gap-4 group cursor-pointer" @click="raceStore.resetRace">
        <div
          class="bg-orange-500 p-2 rounded-xl text-white font-black text-2xl shadow-lg group-hover:rotate-12 transition-transform"
        >
          <i class="fa-solid fa-horse"></i>
        </div>
        <div>
          <h1 class="text-xl font-black tracking-tighter uppercase italic leading-none">
            Horse Racing
          </h1>
          <span class="text-[10px] text-slate-400 font-bold tracking-[0.2em] uppercase">
            Championship 2026
          </span>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="handleGenerate"
          :disabled="raceStore.isRunning"
          class="bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-bold transition-all active:scale-95 border border-slate-600 flex items-center gap-2"
        >
          <i class="fa-solid fa-bolt text-orange-400"></i>
          GENERATE PROGRAM
        </button>

        <button
          @click="handleStart"
          :disabled="raceStore.isRunning || raceStore.status === 'finished'"
          :class="[
            'px-6 py-2 rounded-xl font-bold text-white text-sm transition-all',
            raceStore.isRunning || raceStore.status === 'finished'
              ? 'bg-slate-300 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700',
          ]"
        >
          <div class="relative z-10 flex items-center gap-2">
            <span v-if="raceStore.isRunning" class="animate-pulse">● RACING...</span>
            <span v-else>START RACE</span>
          </div>
          <div
            class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"
          ></div>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRaceStore } from '~/stores/useRaceStore';
const raceStore = useRaceStore();

const handleGenerate = () => {
  raceStore.generateProgram();
};

const handleStart = () => {
  if (!raceStore.isGenerated) return;
  raceStore.startRace();
};
</script>

<style scoped>
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
.animate-shimmer {
  animation: shimmer 2s infinite;
}
</style>
