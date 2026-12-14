export type Trip = {
  _id: string;
  providerName: string;
  rating: number;
  reviews: number;
  from: string;
  to: string;
  vehicle?: string;
  loadAllowance?: string;
  duration?: string;
  departureDate: string;
  departureTime?: string;
  pricePerSeat: number;
  totalSeats: number;
  seatsLeft: number;
  comfortStyle?: string;
};

export type TripsResponse = {
  success: boolean;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
  count: number;
  trips: Trip[];
};

export type CreateTripReq = {
  from: string;
  to: string;
  pricePerSeat: number;
  totalSeats: number;
  departureDate: string;
  vehicle?: string;
  loadAllowance?: string;
  duration?: string;
  comfortStyle?: string;
  departureTime?: string;
  providerName?: string;
};
