export const BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:5050/api";

export const API_URLS = {
  trips: "/trips",
  trip: (id: string) => `/trips/${id}`,
  myTrips: "/trips/mine",
  bookings: "/bookings",
  myBookings: "/bookings/mine",
  register: "/auth/register",
  login: "/auth/login",
  me: "/auth/me",
};
