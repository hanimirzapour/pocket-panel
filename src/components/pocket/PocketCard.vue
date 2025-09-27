<template>
  <div>
    <h2 class="text-xl font-bold mb-4">{{ pocket?.title }}</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="flex gap-4">
        <div class="font-semibold">{{ $t("Type") }}:</div>
        <div
          v-if="pocket && state && pocket.type in state"
          :class="typeColors[pocket.type]"
          class="px-2 py-1 rounded text-sm"
        >
          {{ $t(state[pocket.type]) }}
        </div>
      </div>
      <div class="flex gap-4">
        <div class="font-semibold">{{ $t("Time") }}:</div>
        <div>{{ formatDate(pocket?.dateTime.date, true) }}</div>
      </div>
    </div>

    <div class="mt-8">
      <div class="font-semibold">{{ $t("Description") }}:</div>
      <p>{{ pocket?.description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
import { useDate } from "@/composables/useDate";
import { typeColors, type Pocket } from "@/types/pockets";
import { useLookupsStore } from "@/stores/lookups";
import { storeToRefs } from "pinia";

const props = defineProps<{
  pocket?: Pocket;
}>();

const lookupsStore = useLookupsStore();
const { state } = storeToRefs(lookupsStore);

const { formatDate } = useDate();
</script>
