import api from '@/api/config';

export interface PocketType {
 id: number;
 name: string;
}

export const getLookups = async (): Promise<PocketType[]> => {
  const res = await api.get('/test1.php?r=lookups');
  if (!res.data.lookups) {
    throw new Error(res.data.message);
  }

  return res.data.lookups;
};
