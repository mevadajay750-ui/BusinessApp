import { env } from '@app/config/env';
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use(config => {
  // Attach auth token from MMKV when available
  return config;
});
