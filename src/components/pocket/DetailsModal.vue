<template>
  <dialog :class="{ 'modal-open': modelValue }" class="modal">
    <div v-if="pocket" class="modal-box max-w-5xl">
      <div class="flex justify-end">
        <button class="btn btn-sm btn-circle" @click="close">
          <XIcon class="w-8 h-8 p-2" />
        </button>
      </div>

      <h2 class="text-xl font-bold mb-4">{{ pocket.title }}</h2>

      <div class="max-h-[60vh] overflow-y-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex gap-4">
            <div class="font-semibold">{{ $t("Type") }}:</div>
            <div :class="typeColors[pocket.type]" class="px-2 py-1 rounded text-sm">
              {{ $t(state[pocket.type]) }}
            </div>
          </div>
          <div class="flex gap-4">
            <div class="font-semibold">{{ $t("Time") }}:</div>
            <div>{{ formatDate(pocket.dateTime.date) }}</div>
          </div>
        </div>

        <div class="mt-8">
          <div class="font-semibold">{{ $t("Description") }}:</div>
          <p>{{ pocket.description }}</p>
        </div>
      </div>
    </div>

    <form method="dialog" class="modal-backdrop">
      <div @click="close"></div>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { ref, watch, defineProps, defineEmits } from "vue";
import { useDate } from "@/composables/useDate";
import { typeColors, type Pocket } from "@/types/pockets";
import XIcon from "../icons/XIcon.vue";
import { useLookupsStore } from "@/stores/lookups";
import { storeToRefs } from "pinia";

const props = defineProps<{
  modelValue: boolean;
  pocket?: Pocket;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", val: boolean): void;
}>();

const close = () => emit("update:modelValue", false);

const lookupsStore = useLookupsStore();
const { state } = storeToRefs(lookupsStore);

const { formatDate } = useDate();
</script>
