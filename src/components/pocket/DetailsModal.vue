<template>
  <dialog :class="{ 'modal-open': modelValue }" class="modal">
    <div v-if="pocket" class="modal-box max-w-5xl">
      <div class="flex justify-end">
        <button class="btn btn-sm btn-circle" @click="close">
          <XIcon class="w-8 h-8 p-2" />
        </button>
      </div>

      <PocketCard :pocket="pocket" class="mb-8" />
    </div>

    <form method="dialog" class="modal-backdrop">
      <div @click="close"></div>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { ref, watch, defineProps, defineEmits } from "vue";
import { typeColors, type Pocket } from "@/types/pockets";
import XIcon from "../icons/XIcon.vue";
import { storeToRefs } from "pinia";
import PocketCard from "./PocketCard.vue";

const props = defineProps<{
  modelValue: boolean;
  pocket?: Pocket;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", val: boolean): void;
  (e: "close"): void;
}>();

const close = () => {
 emit("update:modelValue", false)
 emit("close")
};
</script>
