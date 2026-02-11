<template>
  <div
    class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full"
  >
    <div class="bg-blue-600 p-4 text-white font-bold uppercase text-center text-sm">Program</div>
    <div class="overflow-y-auto flex-1 p-3 space-y-3 custom-scrollbar">
      <div
        v-for="round in raceStore.program"
        :key="round.id"
        class="border border-slate-100 rounded-xl overflow-hidden shadow-sm"
      >
        <div class="bg-slate-800 text-white text-[10px] font-bold p-1.5 px-3 flex justify-between">
          <span>{{ round.id }}. ROUND</span>
          <span>{{ round.distance }}m</span>
        </div>
        <table class="w-full text-[11px]">
          <tbody class="divide-y divide-slate-50">
            <tr
              v-for="(horse, idx) in round.participants"
              :key="horse.id"
              class="hover:bg-slate-50"
            >
              <td class="p-2 w-8 font-bold text-slate-400 text-center">{{ idx + 1 }}</td>
              <td class="p-2 text-slate-700 font-medium">{{ horse.name }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-if="raceStore.program.length === 0"
        class="h-full flex items-center justify-center text-slate-300 italic text-sm"
      >
        The program has not been created yet.
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRaceStore } from '~/stores/useRaceStore';
const raceStore = useRaceStore();
</script>
