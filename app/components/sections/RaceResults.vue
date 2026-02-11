<template>
  <div
    class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full"
  >
    <div class="bg-green-600 p-4 text-white font-bold uppercase text-center text-sm shadow-md">
      Results
    </div>
    <div class="overflow-y-auto flex-1 p-3 space-y-4 custom-scrollbar">
      <div v-for="result in raceStore.results" :key="result.roundId" class="space-y-2">
        <div class="flex items-center gap-2">
          <span class="h-[1px] flex-1 bg-slate-100"></span>
          <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Round {{ result.roundId }} Results
          </span>
          <span class="h-[1px] flex-1 bg-slate-100"></span>
        </div>
        <div class="grid gap-1.5">
          <SectionsResultRow
            v-for="(horse, index) in result.ranking"
            :key="horse.id"
            :horse="horse"
            :rank="index + 1"
          />
        </div>
      </div>
      <div
        v-if="raceStore.results.length === 0"
        class="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 opacity-30"
      >
        <div class="text-4xl">
          <i class="fa-solid fa-trophy text-orange-400"></i>
        </div>
        <p class="text-xs font-bold italic">Wait for the finish line...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRaceStore } from '~/stores/useRaceStore';
const raceStore = useRaceStore();
</script>
