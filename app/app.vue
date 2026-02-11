<template>
  <div class="min-h-screen bg-slate-100 font-sans text-slate-900">
    <SectionsAppHeader />

    <main class="max-w-[1600px] mx-auto p-6 grid grid-cols-12 gap-6">
      <section class="col-span-12 lg:col-span-2">
        <SectionsHorseTable />
      </section>

      <section class="col-span-12 lg:col-span-6 flex flex-col gap-4 h-[700px]">
        <SectionsRaceTrack v-if="raceStore.isGenerated" />
        <div
          v-else
          class="bg-white rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col items-center justify-center p-8 text-center text-slate-400"
        >
          <i class="fa-solid fa-flag-checkered text-6xl mb-4"></i>
          <h2 class="text-xl font-bold">Race Track</h2>
          <p>Please generate a program to see the track.</p>
        </div>
      </section>

      <section class="col-span-12 lg:col-span-2 h-[700px]">
        <SectionsRaceProgram />
      </section>

      <section class="col-span-12 lg:col-span-2 h-[700px]">
        <SectionsRaceResults />
      </section>
    </main>
    <!-- Champion Modal -->
    <SectionsChampionModal />
  </div>
</template>

<script setup>
import { useRaceStore } from '~/stores/useRaceStore';
const raceStore = useRaceStore();
</script>

<style>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
