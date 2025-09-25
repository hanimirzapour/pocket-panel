<template>
  <div>
    <StatSection />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { usePocketStore } from "@/stores/pockets";
import StatSection from "@/components/pocket/StatSection.vue";

const pocketStore = usePocketStore();

onMounted(() => {
  pocketStore.fetchList();
  pocketStore.fetchLookups();
  pocketStore.fetchStatistics();
});
</script>
