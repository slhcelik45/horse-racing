<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="raceStore.status === 'finished' && !dismissed"
        class="fixed inset-0 z-50 flex items-center justify-center"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="dismissed = true"></div>

        <!-- Modal -->
        <div
          class="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4 text-center overflow-hidden"
        >
          <!-- Konfeti -->
          <div class="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              v-for="i in 40"
              :key="i"
              class="confetti"
              :style="{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                backgroundColor: confettiColors[i % confettiColors.length],
              }"
            />
          </div>

          <!-- İçerik -->
          <div class="relative z-10">
            <div class="text-6xl mb-4 animate-bounce">🏆</div>

            <h2 class="text-2xl font-black text-slate-800 mb-1">The Champion Has Been Decided!</h2>

            <div class="mt-6 mb-6">
              <div
                class="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-300 rounded-2xl px-6 py-4"
              >
                <div
                  class="w-5 h-5 rounded-full shadow-md border-2 border-white"
                  :style="{ backgroundColor: champion.horse.color }"
                ></div>
                <span class="text-xl font-black text-yellow-800">
                  {{ champion.horse.name }}
                </span>
              </div>
            </div>

            <div class="flex justify-center gap-6 text-sm mb-6">
              <div class="bg-slate-50 rounded-xl px-4 py-2">
                <div class="text-xs text-slate-400 font-bold">Total Point</div>
                <div class="text-2xl font-black text-slate-700">{{ champion.score }}</div>
              </div>
              <div class="bg-slate-50 rounded-xl px-4 py-2">
                <div class="text-xs text-slate-400 font-bold">First Place</div>
                <div class="text-2xl font-black text-slate-700">{{ champion.wins }}</div>
              </div>
            </div>

            <button
              @click="dismissed = true"
              class="bg-slate-800 text-white font-bold px-8 py-3 rounded-xl hover:bg-slate-700 transition-colors text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRaceStore } from '~/stores/useRaceStore';

const raceStore = useRaceStore();
const dismissed = ref(false);

const confettiColors = [
  '#f59e0b',
  '#ef4444',
  '#3b82f6',
  '#10b981',
  '#8b5cf6',
  '#ec4899',
  '#f97316',
];

const champion = computed(() => raceStore.champion);

watch(
  () => raceStore.status,
  (s) => {
    if (s === 'running') dismissed.value = false;
  }
);
</script>

<style scoped>
.confetti {
  position: absolute;
  top: -10px;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  animation: confetti-fall linear infinite;
}

@keyframes confetti-fall {
  0% {
    transform: translateY(-10px) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(500px) rotate(720deg);
    opacity: 0;
  }
}

.modal-enter-active {
  transition: all 0.4s ease-out;
}
.modal-leave-active {
  transition: all 0.3s ease-in;
}
.modal-enter-from {
  opacity: 0;
  transform: scale(0.8);
}
.modal-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
