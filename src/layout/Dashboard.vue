<template>
  <div class="flex h-screen bg-base-200">
    <Sidebar :is-mobile="isMobile" :is-open="isOpen" @toggleSidebar="toggleSidebar" />

    <div
      v-if="isMobile && isOpen"
      class="fixed inset-0 bg-gray-800/75 z-40"
      @click="toggleSidebar"
    ></div>

    <main class="flex-1 flex flex-col">
      <HeaderBar @toggleSidebar="toggleSidebar" />
      <div class="px-3 py-4 overflow-auto max-w-[100vw]">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import HeaderBar from "@/components/layout/Header.vue";

const isOpen = ref(true);
const isMobile = ref(false);

const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024;
  if (isMobile.value) isOpen.value = false;
  else isOpen.value = true;
};

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

const toggleSidebar = () => {
  isOpen.value = !isOpen.value;
};
</script>
