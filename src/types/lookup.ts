export interface LookupsResponse {
  status: boolean;
  data: {
    message: string;
    lookups: Lookups;
  }
}

export interface Lookups {
  gender: Record<number, string>;
  state: Record<number, string>;
}