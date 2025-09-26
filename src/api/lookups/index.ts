import api from '@/api/config';
import type { LookupsResponse, Lookups } from '@/types/lookup';

export const getLookups = async (): Promise<Lookups> => {
  const response = await api.get<LookupsResponse>('/test1.php?r=lookups');
  const res = response.data.data
  
  if (!res.lookups) {
    throw new Error(res.message);
  }

  return res.lookups;
};
