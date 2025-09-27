<template>
  <div>
    <StatSection />

    <PocketTable class="mt-8 mb-4" />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { usePocketStore } from "@/stores/pockets";
import StatSection from "@/components/pocket/StatSection.vue";
import PocketTable from "@/components/pocket/table/index.vue";

const pocketStore = usePocketStore();

onMounted(() => {
  pocketStore.fetchList();
  pocketStore.fetchStatistics();
});
</script>
