// stores/lookups.ts
import { defineStore } from "pinia";
import { ref } from "vue";
import { getLookups } from "@/api/lookups";
import { useToastStore } from "@/stores/toast";

export const useLookupsStore = defineStore("lookups", () => {
  const toast = useToastStore();

  const gender = ref<Record<number, string>>({});
  const state = ref<Record<number, string>>({});

  async function fetchLookups() {
    try {
      const res = await getLookups();
      gender.value = res.gender ?? {};
      state.value = res.state ?? {};
    } catch (err: any) {
      toast.show(err.message, "error");
    }
  }

  return {
    gender,
    state,
    fetchLookups,
  };
});
