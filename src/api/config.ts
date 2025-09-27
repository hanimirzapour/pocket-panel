import axios, { type AxiosInstance } from 'axios'
import { useToastStore } from "@/stores/toast";

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const DEFAULT_TIMEOUT = 50000

const http: AxiosInstance = axios.create({
 baseURL: BASE_URL,
 timeout: DEFAULT_TIMEOUT,
 headers: {
  Accept: 'application/json',
  'Content-Type': 'application/json',
 },
})

http.interceptors.request.use(
 (config) => {
  try {
   return config
  } catch (err) {
   return Promise.reject(err)
  }
 },
 (error) => Promise.reject(error)
)

http.interceptors.response.use(
  (response) => {
    const toast = useToastStore();
    const res = response.data;

    if (res.status) {
      return response;
    }

    const errorMessage = res.message || "خطای ناشناخته رخ داد";
    toast.show(errorMessage, 'error');

    return Promise.reject(new Error(errorMessage));
  },
  (error) => {
    const toast = useToastStore();
    toast.show("ارتباط با سرور برقرار نشد", 'error');
    return Promise.reject(error);
  }
);


export default http
