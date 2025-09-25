import { defineStore } from "pinia";
import { ref } from "vue";
import type { User } from "@/types/user";
import { getUserInfo } from "@/api/user/info";
import { useToastStore } from "@/stores/toast";

export const useUserStore = defineStore("user", () => {
  const toast = useToastStore();

  const user = ref<User | null>(null);

  async function fetchUser() {
    try {
      user.value = await getUserInfo();
    } catch (err: any) {
      toast.show(err.message, 'error');
    }
  }

  return { user, fetchUser };
});
