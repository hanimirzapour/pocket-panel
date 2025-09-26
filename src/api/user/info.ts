import api from '@/api/config';
import type { User, UserResponse } from "@/types/user";

export const getUserInfo = async (): Promise<User> => {
  const response = await api.get<UserResponse>('/test1.php?r=admin');
  const res = response.data.data

  if (!res.user) {
    throw new Error(res.message);
  }

  return res.user;
};
