<template>
  <div class="flex h-screen bg-base-200">
    <Sidebar :is-open="isOpen" />

    <main class="flex-1">
      <HeaderBar @toggleSidebar="toggleSidebar" />
      <div class="mb-4 mx-3">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import HeaderBar from "@/components/layout/Header.vue";

const isOpen = ref(true);

const toggleSidebar = () => {
  isOpen.value = !isOpen.value;
};
</script>
