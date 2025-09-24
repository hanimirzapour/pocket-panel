<template>
  <header
    class="flex items-center justify-between p-4 shadow my-4 mx-3 rounded-lg bg-base-100"
  >
    <div class="flex items-center gap-2">
      <div @click="toggle" class="cursor-pointer">
        <MenuIcon />
      </div>
      <span class="font-medium">{{ today }}</span>
    </div>

    <div class="flex items-center">
      <LanguageChanger />

      <div class="border-x border-neutral-content px-6 mx-6">
        <ThemeToggle />
      </div>

      <LogoutIcon class="cursor-pointer" :class="{ 'rotate-180': !uiStore.isRtl }" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { defineEmits } from "vue";
import { useUiStore } from "@/stores/ui";
import { useDate } from "@/composables/useDate";

import LogoutIcon from "../icons/LogoutIcon.vue";
import MenuIcon from "../icons/MenuIcon.vue";
import ThemeToggle from "./ThemeToggle.vue";
import LanguageChanger from "./LanguageChanger.vue";

const emit = defineEmits(["toggleSidebar"]);

const uiStore = useUiStore();
const { today } = useDate();

const toggle = () => {
  emit("toggleSidebar");
};
</script>

<style scoped></style>
