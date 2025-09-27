<template>
  <div class="my-2">
    <div class="join">
      <button
        class="join-item btn"
        :disabled="currentPage === 1"
        @click="emitChange(currentPage - 1)"
      >
        «
      </button>

      <div v-for="page in pagesToShow" :key="page">
        <button v-if="typeof page === 'string'" class="join-item btn btn-disabled">
          ...
        </button>
        <button
          v-else
          class="join-item btn"
          :class="{ 'btn-primary': currentPage === page }"
          @click="emitChange(page)"
        >
          {{ page }}
        </button>
      </div>

      <button
        class="join-item btn"
        :disabled="currentPage === totalPages"
        @click="emitChange(currentPage + 1)"
      >
        »
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineProps, defineEmits } from "vue";

interface Props {
  totalPages: number;
  currentPage: number;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  (e: "update:currentPage", page: number): void;
}>();

const emitChange = (page: number) => {
  if (page >= 1 && page <= props.totalPages) {
    emit("update:currentPage", page);
  }
};

const pagesToShow = computed(() => {
  const pages: (number | string)[] = [];

  if (props.totalPages <= 7) {
    for (let i = 1; i <= props.totalPages; i++) pages.push(i);
  } else {
    pages.push(1);

    if (props.currentPage > 3) pages.push("...");

    for (
      let i = Math.max(2, props.currentPage - 1);
      i <= Math.min(props.totalPages - 1, props.currentPage + 1);
      i++
    ) {
      pages.push(i);
    }

    if (props.currentPage < props.totalPages - 2) pages.push("...");

    pages.push(props.totalPages);
  }

  return pages;
});
</script>
