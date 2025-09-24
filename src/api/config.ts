import axios, { type AxiosInstance } from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const DEFAULT_TIMEOUT = 10000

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

export default http
