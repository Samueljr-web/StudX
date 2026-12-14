export type Booking = {
  _id: string;
  bookingCode: string;
  trip: string;
  passengerName: string;
  phone: string;
  emergencyContact: string;
  seats: number;
  ticketPrice: number;
  serviceFee: number;
  total: number;
};

export type CreateBookingReq = {
  tripId: string;
  passengerName: string;
  phone: string;
  emergencyContact: string;
  seats?: number;
};

// Trip reference as populated on the provider's bookings list.
export type BookingTripRef = {
  _id: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime?: string;
};

export type ProviderBooking = Omit<Booking, "trip"> & {
  trip: BookingTripRef | null;
};
