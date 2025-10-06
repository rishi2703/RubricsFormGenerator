import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { ApiResponse, AuthTokens } from '@/types';
import { store } from '@/store';
import { clearAuth, setTokens } from '@/store/slices/authSlice';
import { setNotification } from '@/store/slices/uiSlice';

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});


apiClient.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.accessToken;

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const state = store.getState();

        store.dispatch(clearAuth());
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
    }
    if (!error.response) {
      store.dispatch(
        setNotification({
          type: 'error',
          title: 'Network Error',
          message: 'Please check your internet connection and try again.',
        })
      );
    }

    if (error.response?.status && error.response.status >= 500) {
      store.dispatch(
        setNotification({
          type: 'error',
          title: 'Server Error',
          message: 'Something went wrong on our end. Please try again later.',
        })
      );
    }
    if (
      error.response?.status &&
      error.response.status >= 400 &&
      error.response.status < 500 &&
      error.response.status !== 401
    ) {
      const errorMessage = 
        (error.response.data as ApiResponse<any>)?.message || 
        'Request failed. Please check your input and try again.';
      
      store.dispatch(
        setNotification({
          type: 'error',
          title: 'Request Failed',
          message: errorMessage,
        })
      );
    }

    return Promise.reject(error);
  }
);

const retryRequest = async (
  requestFn: () => Promise<AxiosResponse>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<AxiosResponse> => {
  let lastError: AxiosError;
  
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error as AxiosError;
  
      if (lastError.response?.status && lastError.response.status >= 400 && lastError.response.status < 500) {
        throw lastError;
      }
 
      if (i === maxRetries) {
        throw lastError;
      }

      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }
  
  throw lastError!;
};

export class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = apiClient;
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await retryRequest(() => this.client.get(url, config));
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await retryRequest(() => this.client.post(url, data, config));
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await retryRequest(() => this.client.put(url, data, config));
    return response.data;
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await retryRequest(() => this.client.patch(url, data, config));
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await retryRequest(() => this.client.delete(url, config));
    return response.data;
  }
}

export const api = new ApiClient();


export { apiClient };

export default api;
