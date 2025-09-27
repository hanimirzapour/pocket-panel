<template>
  <div class="tooltip">
    <div class="tooltip-content">
      {{ $t(title) }}
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";

defineProps<{
  title: string;
}>();
</script>
