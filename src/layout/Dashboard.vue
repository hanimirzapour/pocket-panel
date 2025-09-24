<template>
  <div class="flex h-screen bg-base-200">
    <Sidebar />

    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Sidebar from "@/components/layout/Sidebar.vue";
</script>
