<template>
  <div class="flex items-center gap-3">
    <img :src="user?.pic || '/images/avatar.webp'" class="w-12 h-12 rounded-full" />
    <div v-if="user && !hiddenName">
      <h2 class="font-bold text-base">{{ user.firstname }} {{ user.lastname }}</h2>
      <p class="text-sm opacity-70">{{ user.role }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
import type { User } from "@/types/user";

defineProps<{
  user: User | null;
  hiddenName?: boolean;
}>();
</script>
