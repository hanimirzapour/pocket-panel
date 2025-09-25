<template>
  <div :dir="locale === 'fa' ? 'rtl' : 'ltr'">
    <RouterView />
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useUserStore } from "@/stores/user";
import Toast from "./components/ui/toast.vue";

const userStore = useUserStore();

const { locale } = useI18n();

onMounted(() => {
  userStore.fetchUser();
});
</script>
