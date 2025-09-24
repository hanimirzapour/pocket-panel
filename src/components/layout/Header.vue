<template>
  <header
    class="flex items-center justify-between p-4 shadow my-4 mx-3 rounded-lg bg-base-100"
  >
    <div class="flex items-center gap-2">
      <MenuIcon />
    </div>
    <LogoutIcon />
  </header>
</template>

<script setup lang="ts">
import LogoutIcon from "../icons/LogoutIcon.vue";
import MenuIcon from "../icons/MenuIcon.vue";
</script>

<style scoped></style>
