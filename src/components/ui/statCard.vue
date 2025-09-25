<template>
  <div class="bg-base-100 rounded-xl shadow py-8 text-center">
    <div class="flex justify-center items-center gap-3 text-lg font-semibold">
      <component :is="icon" class="w-8 h-8" />
      {{ $t(label) }}
    </div>
    <p class="text-2xl font-bold mt-4">{{ animatedValue }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, defineProps } from "vue";

interface Props {
  label: string;
  value: number;
  icon: any;
}

const props = defineProps<Props>();

const animatedValue = ref(0);
const duration = 1000;
const stepTime = 16;

let interval: ReturnType<typeof setInterval> | null = null;

const animate = () => {
  if (interval) clearInterval(interval);
  animatedValue.value = 0;

  const steps = Math.ceil(duration / stepTime);
  const increment = props.value / steps;
  let current = 0;

  interval = setInterval(() => {
    current += increment;
    if (current >= props.value) {
      animatedValue.value = props.value;
      clearInterval(interval!);
      interval = null;
    } else {
      animatedValue.value = Math.floor(current);
    }
  }, stepTime);
};

onMounted(() => {
  animate();
});

watch(
  () => props.value,
  () => {
    animate();
  }
);
</script>
