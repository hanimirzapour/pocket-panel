export interface Statistics {
  request: number;
  criticism: number;
  suggestion: number;
}

export interface StatisticsResponse {
  status: boolean;
  data: {
    message: string;
    statistics: Statistics;
  };
}
