import api from '@/api/config';
import type { User } from "@/types/user";

export const getUserInfo = async (): Promise<User> => {
 const res = await api.get('/test1.php?r=admin');
 return res.data.data.user;
};
