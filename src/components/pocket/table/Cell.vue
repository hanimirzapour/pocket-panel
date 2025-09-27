<template>
  <span :class="computedClass">{{ formattedValue }}</span>
</template>

<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps<{
  value: any;
  format?: (val: any, row?: any) => string;
  row?: any;
  cellClass?: string | ((row?: any) => string);
}>();

const formattedValue = props.format ? props.format(props.value, props.row) : props.value;
const computedClass =
  typeof props.cellClass === "function"
    ? props.cellClass(props.row)
    : props.cellClass || "";
</script>
