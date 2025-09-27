import api from '@/api/config';
import type { Pocket, PocketsResponse } from '@/types/pockets';

export const getPockets = async (): Promise<Pocket[]> => {
  const response = await api.get<PocketsResponse>('/test1.php?r=pockets');
  const res = response.data.data

  if (!res.pockets) {
    throw new Error(res.message);
  }

  return res.pockets;
};
