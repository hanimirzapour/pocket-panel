<template>
  <div class="flex flex-col md:flex-row gap-4 justify-center mt-8">
    <StatCard
      v-for="stat in statsList"
      :key="stat.label"
      :label="stat.label"
      :value="statistics?.[stat.label] ?? 0"
      :icon="stat.icon"
      class="flex-1"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, markRaw } from "vue";
import { usePocketStore } from "@/stores/pockets";
import { storeToRefs } from "pinia";
import StatCard from "../ui/statCard.vue";
import LightbulbIcon from "../icons/LightbulbIcon.vue";
import CriticismIcon from "../icons/CriticismIcon.vue";
import MessageIcon from "../icons/MessageIcon.vue";

const pocketStore = usePocketStore();
const { statistics } = storeToRefs(pocketStore);

const statsList = ref([
  { label: "criticism", icon: markRaw(CriticismIcon) },
  { label: "request", icon: markRaw(MessageIcon) },
  { label: "suggestion", icon: markRaw(LightbulbIcon) },
]);
</script>
