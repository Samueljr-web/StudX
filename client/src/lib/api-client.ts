import axios from "axios";
import type { AxiosError } from "axios";
import { BASE_URL } from "../services/api-urls";
import { clearStoredAuth, getToken } from "./auth-storage";

/** Error thrown for any non-2xx API response, with the server's message. */
export class ApiError extends Error {
  status: number;
  details?: string[];
  constructor(message: string, status: number, details?: string[]) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

type ErrorBody = { message?: string; errors?: string[] };

/** Normalise an axios error into our {@link ApiError}. */
function toApiError(error: AxiosError<ErrorBody>): ApiError {
  const status = error.response?.status ?? 0;
  const data = error.response?.data;
  return new ApiError(
    data?.message || error.message || `Request failed (${status})`,
    status,
    data?.errors
  );
}

/** For public endpoints (browsing trips, booking, login/register). */
export const publicClient = axios.create({ baseURL: BASE_URL });

/** For authenticated endpoints: auto-attaches the bearer token. */
export const apiClient = axios.create({ baseURL: BASE_URL });

// Request interceptor: attach the stored token on every authenticated call.
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptors: surface the server's message, and on a 401 drop the
// stale session so the UI falls back to the login prompt. (No token refresh —
// the backend issues a single long-lived JWT.)
publicClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorBody>) => Promise.reject(toApiError(error))
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorBody>) => {
    if (error.response?.status === 401) clearStoredAuth();
    return Promise.reject(toApiError(error));
  }
);
