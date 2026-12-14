import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { getMyBookings } from "../../services";
import { naira, formatDate } from "../../lib/format";
import type { ProviderBooking } from "../../types/bookings";

export function ProviderBookings() {
  const [bookings, setBookings] = useState<ProviderBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    getMyBookings()
      .then((res) => setBookings(res.bookings))
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Failed to load bookings."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.bookingCode.toLowerCase().includes(q) ||
        b.passengerName.toLowerCase().includes(q)
    );
  }, [bookings, query]);

  return (
    <section className="mx-auto mt-10 max-w-[760px]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-ink">
          Bookings{!loading ? ` (${bookings.length})` : ""}
        </h2>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[12.5px] font-semibold text-body transition-colors hover:bg-chip disabled:opacity-50"
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <p className="mb-3 text-[12.5px] text-muted">
        When a passenger arrives, match the code they show against this list to
        confirm their booking.
      </p>

      {bookings.length > 0 && (
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by code or passenger name…"
          className="mb-4 w-full rounded-lg border border-line-soft bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-[#b4b8c0] focus:border-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.12)]"
        />
      )}

      {loading && <p className="text-sm text-muted">Loading bookings…</p>}

      {!loading && error && <p className="text-sm text-brandred">{error}</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="rounded-xl border border-line bg-surface px-5 py-6 text-center text-sm text-muted shadow-card">
          No bookings on your trips yet.
        </p>
      )}

      {!loading && !error && bookings.length > 0 && filtered.length === 0 && (
        <p className="rounded-xl border border-line bg-surface px-5 py-6 text-center text-sm text-muted shadow-card">
          No booking matches “{query}”.
        </p>
      )}

      {!loading && filtered.length > 0 && (
        <ul className="flex flex-col gap-3">
          {filtered.map((b) => (
            <li
              key={b._id}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 py-4 shadow-card"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">
                  {b.passengerName}
                  <span className="ml-2 font-normal text-muted">
                    {b.phone}
                  </span>
                </p>
                <p className="mt-1 text-[12.5px] text-muted">
                  {b.trip ? `${b.trip.from} - ${b.trip.to}` : "Trip removed"}
                  {b.trip ? ` · ${formatDate(b.trip.departureDate)}` : ""} ·{" "}
                  {b.seats} seat{b.seats === 1 ? "" : "s"} · {naira(b.total)}
                </p>
              </div>
              <span className="shrink-0 rounded-lg border border-dashed border-blue bg-softblue px-3 py-1.5 text-[13px] font-extrabold tracking-[1px] text-blue-ink">
                {b.bookingCode}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
