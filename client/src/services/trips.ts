import { apiClient, publicClient } from "../lib/api-client";
import type { CreateTripReq, Trip, TripsResponse } from "../types/trips";
import { API_URLS } from "./api-urls";

export async function getTrips(params: { page?: number; limit?: number } = {}) {
  const { data } = await publicClient.get<TripsResponse>(API_URLS.trips, {
    params,
  });
  return data;
}

export async function createTrip(body: CreateTripReq) {
  const { data } = await apiClient.post<{ success: boolean; trip: Trip }>(
    API_URLS.trips,
    body
  );
  return data;
}

export async function getMyTrips() {
  const { data } = await apiClient.get<{
    success: boolean;
    count: number;
    trips: Trip[];
  }>(API_URLS.myTrips);
  return data;
}

export async function deleteTrip(id: string) {
  const { data } = await apiClient.delete<{
    success: boolean;
    message: string;
  }>(API_URLS.trip(id));
  return data;
}
