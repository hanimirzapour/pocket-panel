import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { getPockets, getStatistics } from "@/api/pocket";
import { useToastStore } from "@/stores/toast";
import type { Pocket, Statistics } from "@/types/pockets";


export const usePocketStore = defineStore("pocket", () => {
  const toast = useToastStore();

  const list = ref<Pocket[]>([]);
  const statistics = ref<Statistics>();

  const currentPage = ref(1);
  const perPage = ref(20);
  const selectedType = ref(0);

  async function fetchList() {
    list.value = await getPockets();
  }

  async function fetchStatistics() {
    try {
      statistics.value = await getStatistics();
    } catch (err: any) {
      toast.show(err.message, 'error');
    }
  }

  const filteredList = computed(() =>
    list.value.filter(
      item => !selectedType.value || item.type == selectedType.value
    )
  );


  const pockets = computed(() => {
    const start = (currentPage.value - 1) * perPage.value;
    return filteredList.value.slice(start, start + perPage.value);
  });

  const totalPages = computed(() =>
    Math.ceil(filteredList.value.length / perPage.value)
  );

  return {
    list,
    statistics,
    pockets,
    totalPages,
    currentPage,
    perPage,
    selectedType,
    fetchList,
    fetchStatistics,
  };
});
