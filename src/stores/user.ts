import { defineStore } from "pinia";
import { ref } from "vue";
import type { User } from "@/types/user";
import { getUserInfo } from "@/api/user/info";

export const useUserStore = defineStore("user", () => {
  const user = ref<User | null>(null);

  async function fetchUser() {
    user.value = await getUserInfo();
  }

  return { user, fetchUser };
});
