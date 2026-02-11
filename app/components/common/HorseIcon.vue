<template>
  <div
    class="rounded-full flex items-center justify-center shadow-md border-2 border-white/30"
    :style="{
      backgroundColor: color,
      width: `${size}px`,
      height: `${size}px`,
    }"
  >
    <i class="fa-solid fa-horse text-white" :style="{ fontSize: `${size * 0.5}px` }"></i>
  </div>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: '#000000',
  },
  size: {
    type: Number,
    default: 32,
  },
});
</script>
