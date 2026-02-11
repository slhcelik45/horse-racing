<template>
  <div
    class="bg-emerald-800 rounded-2xl shadow-2xl border-4 border-emerald-900 p-4 relative overflow-hidden h-full flex flex-col"
  >
    <div class="absolute right-0 top-0 bottom-0 w-6 z-[12] flex flex-col">
      <div v-for="row in 40" :key="row" class="flex flex-1">
        <div class="flex-1" :class="row % 2 === 0 ? 'bg-white' : 'bg-black'"></div>
        <div class="flex-1" :class="row % 2 === 0 ? 'bg-black' : 'bg-white'"></div>
      </div>
    </div>

    <!-- Round Bilgisi -->
    <div class="text-center text-white/80 text-xs font-bold mb-2 z-10">
      Round {{ raceStore.currentRoundIndex + 1 }} / 6 — {{ raceStore.currentRound?.distance ?? 0 }}m
    </div>

    <div class="relative z-10 flex-1 flex flex-col border-y border-emerald-700">
      <div
        v-for="(horse, index) in raceStore.currentRound?.participants"
        :key="horse.id"
        class="flex-1 border-b border-emerald-700/50 flex items-center relative"
      >
        <span class="absolute left-0 text-[10px] font-bold text-emerald-400/50 px-2">{{
          index + 1
        }}</span>

        <div
          class="absolute transition-transform duration-100 ease-linear"
          :style="{
            transform: `translateX(${progress[horse.id] || 0}px)`,
            left: '40px',
          }"
        >
          <div class="flex flex-col items-center">
            <span class="text-[8px] whitespace-nowrap bg-black/50 text-white px-1 rounded mb-0.5">
              {{ horse.name }}
            </span>
            <CommonHorseIcon :color="horse.color" :size="28" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRaceStore } from '~/stores/useRaceStore';

const raceStore = useRaceStore();
const progress = ref({});
const finishOrder = ref([]);
let animationFrame = null;

const resetPositions = () => {
  cancelAnimationFrame(animationFrame);
  const participants = raceStore.currentRound?.participants || [];
  participants.forEach((h) => (progress.value[h.id] = 0));
  finishOrder.value = [];
};

const startRaceAnimation = () => {
  const participants = raceStore.currentRound?.participants || [];
  if (participants.length === 0) return;

  const trackWidth = 645;

  resetPositions();

  const animate = () => {
    participants.forEach((horse) => {
      if (progress.value[horse.id] >= trackWidth) return;

      const speed = horse.condition * 0.05 + Math.random() * 1.5;
      progress.value[horse.id] += speed;

      if (
        progress.value[horse.id] >= trackWidth &&
        !finishOrder.value.find((h) => h.id === horse.id)
      ) {
        finishOrder.value.push({ ...horse });
      }
    });

    participants.forEach((horse) => {
      if (
        progress.value[horse.id] >= trackWidth &&
        !finishOrder.value.some((h) => h.id === horse.id)
      ) {
        finishOrder.value.push({
          id: horse.id,
          name: horse.name,
          condition: horse.condition,
          color: horse.color,
        });
      }
    });

    if (finishOrder.value.length < participants.length) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      handleRaceFinish();
    }
  };

  animationFrame = requestAnimationFrame(animate);
};

const handleRaceFinish = () => {
  cancelAnimationFrame(animationFrame);
  console.log('Finish order:', finishOrder.value.length, finishOrder.value);
  raceStore.completeRound(finishOrder.value);
};

watch(
  () => raceStore.currentRoundIndex,
  () => {
    if (raceStore.status === 'running') {
      setTimeout(() => {
        startRaceAnimation();
      }, 500);
    }
  }
);

watch(
  () => raceStore.status,
  (newStatus) => {
    if (newStatus === 'running') {
      resetPositions();
      setTimeout(() => {
        startRaceAnimation();
      }, 500);
    }
    if (newStatus === 'waiting') return;
  }
);
</script>
