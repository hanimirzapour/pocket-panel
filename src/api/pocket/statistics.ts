import api from '@/api/config';
import type { StatisticsResponse, Statistics } from '@/types/pockets';

export const getStatistics = async (): Promise<Statistics> => {
  const response = await api.get<StatisticsResponse>('/test1.php?r=statistics');
  const res = response.data.data
  
  if (!res.statistics) {
    throw new Error(res.message);
  }

  return res.statistics;
};
