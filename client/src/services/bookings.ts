import { apiClient, publicClient } from "../lib/api-client";
import type {
  Booking,
  CreateBookingReq,
  ProviderBooking,
} from "../types/bookings";
import { API_URLS } from "./api-urls";

export async function createBooking(body: CreateBookingReq) {
  const { data } = await publicClient.post<{
    success: boolean;
    booking: Booking;
  }>(API_URLS.bookings, body);
  return data;
}

export async function getMyBookings() {
  const { data } = await apiClient.get<{
    success: boolean;
    count: number;
    bookings: ProviderBooking[];
  }>(API_URLS.myBookings);
  return data;
}
