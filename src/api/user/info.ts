import api from '@/api/config';
import type { User } from "@/types/user";

export const getUserInfo = async (): Promise<User> => {
  const res = await api.get('/test1.php?r=admin');
  if (!res.data.user) {
    throw new Error(res.data.message || "اطلاعات کاربر پیدا نشد");
  }

  return res.data.user;
};
