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

export interface DateTime {
  date: string;
  timezone: string;
  timezone_type: number;
}

export interface Pocket {
  id: string;
  title: string;
  description: string;
  type: number;
  dateTime: DateTime;
}

export interface PocketsResponse {
  status: boolean;
  data: {
    message: string;
    pockets: Pocket[];
  };
}

export interface StatColors {
  [key: number]: string;
}

export const TYPE_REQUEST = 1001;
export const TYPE_CRITICISM = 1002;
export const TYPE_SUGGESTION = 1003;

export const typeColors: StatColors = {
  [TYPE_REQUEST]: "bg-info text-info-content",
  [TYPE_CRITICISM]: "bg-error text-error-content",
  [TYPE_SUGGESTION]: "bg-success text-success-content",
};
