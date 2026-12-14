import { useState } from "react";
import { useFormik } from "formik";
import type { Trip } from "../types/trips";
import { naira } from "../lib/format";
import { createBooking } from "../services";
import { bookingSchema } from "../lib/validation";
import { cn, toNigerianE164 } from "../lib/utils";
import { Button } from "./button";
import { CheckIcon, CloseIcon } from "./icons";

type BookingModalProps = {
  trip: Trip;
  onClose: () => void;
  onBooked?: () => void;
};

const SERVICE_FEE = 150;

const fieldInput =
  "w-full rounded-lg border border-line-soft bg-surface px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-[#b4b8c0] focus:border-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.12)]";
const fieldError =
  "border-brandred focus:border-brandred focus:shadow-[0_0_0_3px_rgba(226,59,59,0.12)]";
const errorText = "text-[12px] font-medium text-brandred";

const summaryLine = (trip: Trip) => {
  const time = trip.departureTime ?? "";
  const duration = trip.duration ?? "";
  return [time, duration].filter(Boolean).join(" · ");
};

export function BookingModal({ trip, onClose, onBooked }: BookingModalProps) {
  const ticketPrice = trip.pricePerSeat;
  const total = ticketPrice + SERVICE_FEE;
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: { passengerName: "", phone: "", emergencyContact: "" },
    validationSchema: bookingSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);
      try {
        const { booking } = await createBooking({
          tripId: trip._id,
          passengerName: values.passengerName.trim(),
          // Entered as a local 11-digit number; sent as +234 E.164.
          phone: toNigerianE164(values.phone),
          emergencyContact: toNigerianE164(values.emergencyContact),
        });
        onBooked?.();
        setBookingCode(booking.bookingCode);
      } catch (err) {
        setStatus(
          err instanceof Error ? err.message : "Could not complete booking."
        );
      }
    },
  });

  type FieldName = keyof typeof formik.values;
  const fieldErr = (name: FieldName) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;
  const inputCls = (name: FieldName) =>
    cn(fieldInput, fieldErr(name) && fieldError);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[rgba(15,20,30,0.45)] px-4 py-8"
      onClick={onClose}
    >
      {bookingCode ? (
        <div
          className="m-auto w-full max-w-[400px] rounded-2xl bg-surface p-7 text-center shadow-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Booking confirmed"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-brandgreen text-white">
            <CheckIcon />
          </span>
          <h2 className="mb-1.5 text-lg font-bold text-ink">
            Booking Confirmed!
          </h2>
          <p className="mb-5 text-[13px] text-muted">
            Show this code to claim your seat on{" "}
            <span className="font-semibold text-ink">
              {trip.from} - {trip.to}
            </span>
            .
          </p>
          <div className="mb-6 rounded-xl border border-dashed border-blue bg-softblue px-4 py-4">
            <p className="mb-1 text-[11px] font-semibold tracking-wide text-muted uppercase">
              Booking Code
            </p>
            <p className="text-2xl font-extrabold tracking-[2px] text-blue-ink">
              {bookingCode}
            </p>
          </div>
          <Button
            type="button"
            className="w-full py-3 text-[15px]"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      ) : (
        <div
          className="m-auto w-full max-w-[400px] rounded-2xl bg-surface p-6 shadow-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-[18px] flex items-center justify-between">
            <h2
              id="booking-title"
              className="relative pl-3 text-lg font-bold text-ink before:absolute before:inset-y-0.5 before:left-0 before:w-1 before:rounded-sm before:bg-blue"
            >
              Book Your Seat
            </h2>
            <button
              type="button"
              className="flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-opacity hover:opacity-85"
              aria-label="Close"
              onClick={onClose}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="relative mb-[22px] rounded-xl bg-softblue p-4">
            <h3 className="mb-2.5 text-sm font-bold text-ink">Trip Summary</h3>
            <p className="mb-1.5 text-[13px] font-bold text-ink">
              {trip.from} - {trip.to}
            </p>
            <p className="mb-1 text-[12.5px] text-body">{summaryLine(trip)}</p>
            <p className="mb-1 text-[12.5px] text-body">
              Load Allowance: {trip.loadAllowance ?? "—"}
            </p>
            <p className="mt-2 text-[17px] font-bold text-blue-ink">
              {naira(trip.pricePerSeat)}
            </p>
            <a
              href="#cancellation"
              className="absolute right-4 bottom-3.5 text-[11px] text-brandred hover:underline"
            >
              Cancellation Policy
            </a>
          </div>

          <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>
            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-ink">
                Passenger Details
              </span>
              <input
                type="text"
                className={inputCls("passengerName")}
                placeholder="Temmy Adetola"
                {...formik.getFieldProps("passengerName")}
              />
              {fieldErr("passengerName") && (
                <p className={errorText}>{fieldErr("passengerName")}</p>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-ink">
                Phone Number
              </span>
              <input
                type="tel"
                inputMode="tel"
                className={inputCls("phone")}
                placeholder="+234 703 443 4328"
                {...formik.getFieldProps("phone")}
              />
              {fieldErr("phone") && (
                <p className={errorText}>{fieldErr("phone")}</p>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-ink">
                Emergency Contact
              </span>
              <input
                type="tel"
                inputMode="tel"
                className={inputCls("emergencyContact")}
                placeholder="+234 703 312 2239"
                {...formik.getFieldProps("emergencyContact")}
              />
              {fieldErr("emergencyContact") && (
                <p className={errorText}>{fieldErr("emergencyContact")}</p>
              )}
            </label>

            <div className="mt-1.5 flex flex-col gap-2.5 rounded-xl bg-softblue p-4">
              <div className="flex items-center justify-between text-[13.5px] text-body">
                <span>Ticket Price:</span>
                <span className="font-bold text-ink">{naira(ticketPrice)}</span>
              </div>
              <div className="flex items-center justify-between text-[13.5px] text-body">
                <span>Service Fee:</span>
                <span className="font-bold text-ink">{naira(SERVICE_FEE)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-blue/20 pt-2.5 text-[13.5px] text-body">
                <span>Total:</span>
                <span className="font-bold text-blue-ink">{naira(total)}</span>
              </div>
            </div>

            {formik.status && (
              <p className={cn(errorText, "text-center")}>{formik.status}</p>
            )}

            <Button
              type="submit"
              className="w-full py-3.5 text-[15px] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Processing…" : "Pay"}
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
