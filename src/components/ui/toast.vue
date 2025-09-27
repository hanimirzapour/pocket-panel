<template>
  <div class="toast toast-top toast-end z-100">
    <div v-for="toast in toasts.list" :key="toast.id">
      <div
        v-show="toast.visible"
        class="bg-gradient-to-r text-white rounded-lg mb-3 shadow-lg flex items-center py-2 px-4"
        :class="{
          'from-blue-500 to-blue-600': toast.type === 'info',
          'from-green-500 to-green-600': toast.type === 'success',
          'from-yellow-400 to-yellow-500': toast.type === 'warning',
          'from-red-500 to-pink-500': toast.type === 'error',
        }"
      >
        <div class="flex flex-col w-full">
          <div class="flex items-center w-full px-1 my-2">
            <div class="self-start px-1"></div>
            <div class="overflow-hidden truncate max-w-[300px]">{{ toast.message }}</div>
            <div class="self-start px-1">
              <button class="pt-0 ps-4 cursor-pointer" @click="toasts.hide(toast.id)">
                ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToastStore } from "@/stores/toast";

const toasts = useToastStore();
</script>
