import api from '@/api/config';

export interface Statistics {
 suggestions: number;
 complaints: number;
 requests: number;
}

export const getStatistics = async (): Promise<Statistics> => {
  const res = await api.get('/test1.php?r=statistics');
  if (!res.data.statistics) {
    throw new Error(res.data.message);
  }

  return res.data.statistics;
};
