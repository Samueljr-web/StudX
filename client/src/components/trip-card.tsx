import type { Trip } from "../types/trips";
import { initials, naira } from "../lib/format";
import { Button } from "./button";
import { CarIcon, SnowflakeIcon, StarIcon } from "./icons";

type TripCardProps = {
  trip: Trip;
  onBook: (trip: Trip) => void;
};

const formatDeparture = (trip: Trip) => {
  if (trip.departureTime) return trip.departureTime;
  if (trip.departureDate)
    return new Date(trip.departureDate).toLocaleDateString("en-GB");
  return "—";
};

export function TripCard({ trip, onBook }: TripCardProps) {
  const soldOut = trip.seatsLeft <= 0;

  return (
    <article className="flex flex-col rounded-xl border border-line bg-surface p-[18px] shadow-card">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-badge text-[15px] font-bold tracking-wide text-white">
          {initials(trip.providerName)}
        </div>
        <div>
          <h3 className="mb-[3px] text-[15px] font-bold text-ink">
            {trip.providerName}
          </h3>
          <div className="mb-1.5 flex items-center gap-1.5 text-[11.5px] text-muted">
            <StarIcon className="text-star" />
            <span>
              {trip.rating.toFixed(1)} ({trip.reviews} reviews)
            </span>
          </div>
          {trip.comfortStyle && (
            <div className="flex items-center gap-1.5 text-[11.5px] text-body">
              <SnowflakeIcon className="text-blue" />
              <span>{trip.comfortStyle}</span>
            </div>
          )}
        </div>
      </div>

      <h4 className="mb-2 border-t border-line-soft pt-3.5 text-[15px] font-bold text-ink">
        {trip.from} - {trip.to}
      </h4>
      <p className="mb-3 text-[12.5px] text-muted">
        Departure: {formatDeparture(trip)}
      </p>

      <div className="mb-3.5 flex items-end justify-between">
        <span className="text-xs font-semibold text-brandred">
          {soldOut ? "Sold Out" : `${trip.seatsLeft} Seats Left`}
        </span>
        <span className="text-[19px] font-bold text-blue-ink">
          {naira(trip.pricePerSeat)}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-chip px-3 py-1.5 text-xs text-body">
          <CarIcon className="text-muted" />
          {trip.vehicle || "Car"}
        </span>
        <Button
          className="rounded-md px-4 py-2 text-[12.5px] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => onBook(trip)}
          disabled={soldOut}
        >
          Book Now
        </Button>
      </div>
    </article>
  );
}
