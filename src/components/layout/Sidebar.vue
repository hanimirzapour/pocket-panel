<template>
  <aside class="ms-3 rounded-lg bg-base-100 my-4 w-64">
    <div class="flex items-center justify-between p-4 border-b border-gray-700">
      <span class="font-bold">لوگو</span>
    </div>

    <nav class="flex-1 overflow-y-auto">
      <ul>
        <li
          v-for="(item, index) in items"
          :key="index"
          class="flex items-center gap-2 mx-3 p-2"
        >
          <RouterLink
            :to="item.path"
            class="w-100 flex items-center rounded-lg cursor-pointer hover:bg-primary p-2"
            exact-active-class="bg-primary text-white"
          >
            <component :is="item.icon" class="w-5 h-5" />
            <span class="ms-4">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { ref, markRaw } from "vue";
import HomeIcon from "../icons/HomeIcon.vue";
import PocketIcon from "../icons/PocketIcon.vue";

const items = ref([
  { icon: markRaw(HomeIcon), label: "Home", path: "/" },
  { icon: markRaw(PocketIcon), label: "Pockets", path: "/pocket/admin" },
]);
</script>
