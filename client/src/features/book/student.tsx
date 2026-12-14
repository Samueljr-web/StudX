import { useCallback, useEffect, useState } from "react";
import { BookingModal } from "../../components/booking-modal";
import { TripCard } from "../../components/trip-card";
import { getTrips } from "../../services";
import { cn } from "../../lib/utils";
import type { Trip, TripsResponse } from "../../types/trips";

const LIMIT = 6;

const pageBtn =
  "h-9 min-w-9 cursor-pointer rounded-lg border border-line bg-surface px-3.5 text-[13px] text-body transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export function Student() {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [page, setPage] = useState(1);
  const [data, setData] = useState<TripsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    getTrips({ page, limit: LIMIT })
      .then(setData)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load trips.")
      )
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  const trips = data?.trips ?? [];
  const totalPages = data?.totalPages ?? 1;

  return (
    <main className="mx-auto w-full max-w-[1080px] flex-1 px-6 pt-14 pb-[72px]">
      <div className="mx-auto mb-11 max-w-[620px] text-center">
        <h1 className="mb-4 text-[40px] leading-[1.15] font-extrabold tracking-[-0.5px] text-ink max-[900px]:text-[32px] max-[600px]:text-[27px]">
          Available Trips to your Destination
        </h1>
        <p className="mx-auto max-w-[460px] text-sm leading-relaxed text-muted">
          Choose from verified providers, offering safe and affordable rides to
          your destination and book your seat in seconds.
        </p>
      </div>

      {loading && (
        <p className="py-16 text-center text-sm text-muted">Loading trips…</p>
      )}

      {!loading && error && (
        <div className="py-16 text-center">
          <p className="mb-3 text-sm text-brandred">{error}</p>
          <button type="button" className={pageBtn} onClick={load}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && trips.length === 0 && (
        <p className="py-16 text-center text-sm text-muted">
          No trips available yet. Check back soon.
        </p>
      )}

      {!loading && !error && trips.length > 0 && (
        <>
          <section className="mb-12 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
            {trips.map((trip) => (
              <TripCard key={trip._id} trip={trip} onBook={setSelectedTrip} />
            ))}
          </section>

          <nav
            className="flex items-center justify-center gap-2"
            aria-label="Trips pagination"
          >
            <button
              type="button"
              className={pageBtn}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={!data?.hasPrev}
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                type="button"
                key={n}
                className={cn(
                  pageBtn,
                  "min-w-9 px-0 font-semibold",
                  page === n
                    ? "border-blue bg-blue text-white"
                    : "hover:border-[#d4d6db]"
                )}
                aria-current={page === n ? "page" : undefined}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className={pageBtn}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={!data?.hasNext}
            >
              Next
            </button>
          </nav>
        </>
      )}

      {selectedTrip && (
        <BookingModal
          trip={selectedTrip}
          onClose={() => setSelectedTrip(null)}
          onBooked={load}
        />
      )}
    </main>
  );
}
