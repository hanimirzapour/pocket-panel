<template>
  <aside :class="sidebarClasses">
    <div
      class="flex items-center justify-between p-4 border-b border-gray-700"
      :class="[!isOpen && !isMobile ? 'justify-center' : '']"
    >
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
            <span v-if="isOpen || isMobile" class="ms-4">{{ $t(item.label) }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { ref, markRaw, defineProps, computed } from "vue";
import HomeIcon from "../icons/HomeIcon.vue";
import PocketIcon from "../icons/PocketIcon.vue";
import { useUiStore } from "@/stores/ui";

const props = defineProps<{
  isOpen: boolean;
  isMobile: boolean;
}>();

const uiStore = useUiStore();

const items = ref([
  { icon: markRaw(HomeIcon), label: "Home", path: "/" },
  { icon: markRaw(PocketIcon), label: "Pockets", path: "/pocket/admin" },
]);

const sidebarClasses = computed(() => {
  const base = "transition-all duration-300 ease-in-out ms-3 rounded-lg bg-base-100";
  if (props.isMobile) {
    const mobileBase = "fixed top-4 bottom-4 w-64 z-50";
    const transform = props.isOpen
      ? uiStore.isRtl
        ? "right-1"
        : "left-1"
      : uiStore.isRtl
      ? "-right-67"
      : "-left-67";
    return [base, mobileBase, transform].join(" ");
  } else {
    const desktopBase = "my-4";
    const width = props.isOpen ? "w-64" : "w-20";
    return [base, desktopBase, width].join(" ");
  }
});
</script>
