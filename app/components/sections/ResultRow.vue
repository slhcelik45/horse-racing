<template>
  <div
    class="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all group"
  >
    <div
      class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shadow-sm"
      :class="rankColor"
    >
      {{ rank }}
    </div>

    <div class="flex-1 min-w-0">
      <div class="text-[11px] font-bold text-slate-700 truncate group-hover:text-blue-600">
        {{ horse.name }}
      </div>
    </div>

    <div
      class="w-3 h-3 rounded-full border border-white shadow-sm"
      :style="{ backgroundColor: horse.color }"
    ></div>
  </div>
</template>

<script setup>
const props = defineProps(['horse', 'rank']);

const rankColor = computed(() => {
  if (props.rank === 1) return 'bg-yellow-400 text-yellow-900';
  if (props.rank === 2) return 'bg-slate-300 text-slate-700';
  if (props.rank === 3) return 'bg-orange-400 text-orange-900';
  return 'bg-slate-200 text-slate-500';
});
</script>
