<template>
  <div class="flex gap-2 items-center justify-center">
    <Tooltip title="Reply" v-if="pocket.type === TYPE_REQUEST">
      <ReplyIcon
        class="cursor-pointer text-success rounded-full w-8 h-8 p-1 transition-all hover:bg-success hover:text-white"
        @click="$emit('reply', pocket)"
      />
    </Tooltip>
    <Tooltip title="Details">
      <DetailsIcon
        class="cursor-pointer text-info rounded-full w-8 h-8 p-1 transition-all hover:bg-info hover:text-white"
        @click="$emit('details', pocket)"
      />
    </Tooltip>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue";
import ReplyIcon from "@/components/icons/ReplyIcon.vue";
import DetailsIcon from "@/components/icons/DetailsIcon.vue";
import Tooltip from "@/components/ui/Tooltip.vue";
import { TYPE_REQUEST, type Pocket } from "@/types/pockets";

const props = defineProps<{ pocket: Pocket }>();
const emit = defineEmits<{
  (e: "reply", pocket: any): void;
  (e: "details", pocket: any): void;
}>();
</script>
