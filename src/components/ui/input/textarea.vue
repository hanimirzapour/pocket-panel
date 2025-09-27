<template>
  <div class="flex flex-col py-4">
    <label class="label mb-2" :for="id">{{ $t(label) }}</label>
    <textarea
      :id="id"
      v-model="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="textarea textarea-bordered h-32 w-full"
      :class="{ 'border-error': error }"
      :placeholder="$t(placeholder)"
    />
    <p v-if="error" class="text-sm text-red-500 mt-1">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

const props = defineProps<{
  modelValue: string;
  label: string;
  placeholder: string;
  error?: string;
  id?: string;
}>();

const emits = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const modelValue = props.modelValue;
</script>
