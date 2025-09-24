<template>
  <header
    class="flex items-center justify-between p-4 shadow my-4 mx-3 rounded-lg bg-base-100"
  >
    <div class="flex items-center gap-2">
      <div @click="toggle" class="cursor-pointer">
        <MenuIcon />
      </div>
    </div>
    <LogoutIcon class="cursor-pointer" />
  </header>
</template>

<script setup lang="ts">
import { defineEmits } from "vue";

import LogoutIcon from "../icons/LogoutIcon.vue";
import MenuIcon from "../icons/MenuIcon.vue";

const emit = defineEmits(["toggleSidebar"]);
const toggle = () => {
  emit("toggleSidebar");
};
</script>

<style scoped></style>
