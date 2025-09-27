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

    <div class="hidden lg:flex items-center">
      <LanguageChanger />

      <div class="border-x border-neutral-content px-6 mx-6">
        <ThemeToggle />
      </div>

      <LogoutIcon class="cursor-pointer" :class="{ 'rotate-180': !uiStore.isRtl }" />
    </div>

    <div class="lg:hidden relative">
      <div class="dropdown dropdown-end">
        <div tabindex="1" role="button" class="btn btn-ghost rounded-field px-0">
          <DotverticallIcon class="w-5 h-5" />
        </div>
        <ul
          tabindex="1"
          class="menu dropdown-content bg-base-200 rounded-box z-1 mt-4 w-52 p-2 shadow-sm"
        >
          <li><LanguageChanger /></li>
          <li><ThemeToggle /></li>
          <li>
            <div>
              <LogoutIcon :class="{ 'rotate-180': !uiStore.isRtl }" class="w-5 h-5" />
              <span>{{ $t("Logout") }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { defineEmits, ref } from "vue";
import { useUiStore } from "@/stores/ui";
import { useDate } from "@/composables/useDate";

import LogoutIcon from "../icons/LogoutIcon.vue";
import MenuIcon from "../icons/MenuIcon.vue";
import DotverticallIcon from "../icons/DotverticallIcon.vue";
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
