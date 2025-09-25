import { defineStore } from "pinia";
import { ref } from "vue";
import { getPockets, getPocketTypes, getStatistics } from "@/api/pocket";
import { useToastStore } from "@/stores/toast";

export const usePocketStore = defineStore("pocket", () => {
  const toast = useToastStore();

  const list = ref<any[]>([]);
  const lookups = ref<any[]>([]);
  const statistics = ref<any>(null);

  async function fetchList() {
    list.value = await getPockets();
  }

  async function fetchLookups() {
    lookups.value = await getPocketTypes();
  }

  async function fetchStatistics() {
    try {
        statistics.value = await getStatistics();
      } catch (err) {
        toast.show(err.message, 'error');
      }
    }

  return {
    list,
    lookups,
    statistics,
    fetchList,
    fetchLookups,
    fetchStatistics,
  };
});
