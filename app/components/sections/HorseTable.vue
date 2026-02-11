<template>
  <div
    class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[700px]"
  >
    <div class="bg-yellow-400 p-4 flex justify-between items-center">
      <h3 class="font-bold text-slate-800 uppercase tracking-tight">Horse List (1-20)</h3>
      <span class="bg-yellow-500 text-yellow-900 text-[10px] px-2 py-1 rounded-full font-bold">
        {{ raceStore.horses.length }} HORSES
      </span>
    </div>

    <div class="overflow-y-auto flex-1 custom-scrollbar">
      <table class="w-full text-left border-collapse">
        <thead class="bg-slate-50 sticky top-0 z-10 shadow-sm">
          <tr>
            <th class="p-4 text-[11px] font-bold text-slate-400 uppercase">Name</th>
            <th class="p-4 text-[11px] font-bold text-slate-400 uppercase text-center">Cond.</th>
            <th class="p-4 text-[11px] font-bold text-slate-400 uppercase text-right">Color</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr
            v-for="horse in raceStore.horses"
            :key="horse.id"
            class="hover:bg-blue-50/50 transition-colors group"
          >
            <td class="p-4">
              <span
                class="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors italic"
              >
                {{ horse.name }}
              </span>
            </td>
            <td class="p-4 text-center">
              <div
                class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 font-mono text-xs font-bold"
                :class="horse.condition > 80 ? 'text-green-600 bg-green-50' : 'text-slate-600'"
              >
                {{ horse.condition }}
              </div>
            </td>
            <td class="p-4 text-right">
              <div
                class="inline-block w-4 h-4 rounded-full border-2 border-white shadow-sm"
                :style="{ backgroundColor: horse.color }"
              ></div>
            </td>
          </tr>
        </tbody>
      </table>

      <div
        v-if="raceStore.horses.length === 0"
        class="p-8 text-center text-slate-400 text-sm italic"
      >
        Please generate horses to see the list.
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRaceStore } from '~/stores/useRaceStore';
const raceStore = useRaceStore();

onMounted(() => {
  if (raceStore.horses.length === 0) raceStore.generateHorses();
});
</script>
