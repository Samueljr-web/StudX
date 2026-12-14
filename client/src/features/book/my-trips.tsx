import { useCallback, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteTrip, getMyTrips } from "../../services";
import { naira, formatDate } from "../../lib/format";
import type { Trip } from "../../types/trips";

type MyTripsProps = {
  reloadSignal: number;
};

export function MyTrips({ reloadSignal }: MyTripsProps) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    getMyTrips()
      .then((res) => setTrips(res.trips))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load trips.")
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load, reloadSignal]);

  const handleDelete = async (id: string) => {
    setError(null);
    setDeletingId(id);
    try {
      await deleteTrip(id);
      setTrips((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete trip.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="mx-auto mt-10 max-w-[760px]">
      <h2 className="mb-4 text-base font-bold text-ink">
        Your Trips{!loading && trips.length > 0 ? ` (${trips.length})` : ""}
      </h2>

      {loading && <p className="text-sm text-muted">Loading your trips…</p>}

      {!loading && error && <p className="text-sm text-brandred">{error}</p>}

      {!loading && !error && trips.length === 0 && (
        <p className="rounded-xl border border-line bg-surface px-5 py-6 text-center text-sm text-muted shadow-card">
          You haven&apos;t added any trips yet.
        </p>
      )}

      {!loading && trips.length > 0 && (
        <ul className="flex flex-col gap-3">
          {trips.map((trip) => (
            <li
              key={trip._id}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 py-4 shadow-card"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">
                  {trip.from} - {trip.to}
                </p>
                <p className="mt-1 text-[12.5px] text-muted">
                  {formatDate(trip.departureDate)}
                  {trip.departureTime ? ` · ${trip.departureTime}` : ""} ·{" "}
                  {naira(trip.pricePerSeat)} ·{" "}
                  <span className={trip.seatsLeft <= 0 ? "text-brandred" : ""}>
                    {trip.seatsLeft}/{trip.totalSeats} seats left
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(trip._id)}
                disabled={deletingId === trip._id}
                aria-label="Delete trip"
                className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-[12.5px] font-semibold text-brandred transition-colors hover:bg-brandred/5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 className="size-4" />
                {deletingId === trip._id ? "Deleting…" : "Delete"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
