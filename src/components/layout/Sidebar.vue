<template>
  <aside :class="sidebarClasses">
    <div
      class="flex items-center justify-between border-b border-gray-700 py-6 px-4"
      :class="[!isOpen && !isMobile ? 'justify-center' : '']"
    >
      <UserCard :user="user" :hidden-name="!isOpen && !isMobile" />
    </div>

    <nav class="flex-1 overflow-y-auto">
      <ul>
        <li
          v-for="(item, index) in sidebarItems"
          :key="index"
          class="flex items-center gap-2 mx-3 p-2"
        >
          <RouterLink
            :to="item.path"
            class="w-100 flex items-center rounded-lg cursor-pointer hover:bg-primary p-2"
            exact-active-class="bg-primary text-white"
            @click="onLinkClick"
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
import { ref, markRaw, defineProps, computed, defineEmits } from "vue";
import { storeToRefs } from "pinia";
import { sidebarItems } from "@/data/sidebarItems";
import { useUiStore } from "@/stores/ui";
import { useUserStore } from "@/stores/user";
import UserCard from "../ui/userCard.vue";

const props = defineProps<{
  isOpen: boolean;
  isMobile: boolean;
}>();

const emit = defineEmits(["toggleSidebar"]);

const uiStore = useUiStore();

const userStore = useUserStore();
const { user } = storeToRefs(userStore);

const onLinkClick = () => {
  if (props.isMobile) {
    emit("toggleSidebar");
  }
};

const sidebarClasses = computed(() => {
  const base =
    "transition-[width,transform] duration-300 ease-in-out ms-3 rounded-lg bg-base-100 shadow";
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
