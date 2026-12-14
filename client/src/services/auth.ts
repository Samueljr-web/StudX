import { apiClient, publicClient } from "../lib/api-client";
import type { AuthResponse } from "../types/auth";
import { API_URLS } from "./api-urls";

type Role = "provider" | "student";
type Credentials = { email: string; password: string };
type Registration = {
  name: string;
  email: string;
  password: string;
  role: Role;
};

/** Create an account for the given role and return a session token. */
export async function register(body: Registration) {
  const { data } = await publicClient.post<AuthResponse>(
    API_URLS.register,
    body
  );
  return data;
}

export async function login(body: Credentials & { role?: string }) {
  const { data } = await publicClient.post<AuthResponse>(API_URLS.login, body);
  return data;
}

export async function me() {
  const { data } = await apiClient.get<AuthResponse>(API_URLS.me);
  return data;
}
