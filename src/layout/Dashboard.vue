<template>
  <div class="flex h-screen bg-base-200">
    <Sidebar />

    <main class="flex-1">
      <HeaderBar />
      <div class="mb-4 mx-3">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import Sidebar from "@/components/layout/Sidebar.vue";
import HeaderBar from "@/components/layout/Header.vue";
</script>
