<template>
  <div :dir="locale === 'fa' ? 'rtl' : 'ltr'">
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { locale } = useI18n();
</script>
