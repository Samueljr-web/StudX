import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { Button } from "../../components/button";
import { CheckIcon } from "../../components/icons";
import { AuthModal } from "../../components/auth-modal";
import { DatePicker } from "../../components/ui/date-picker";
import { createTrip } from "../../services";
import { useAuth } from "../../lib/auth-context";
import { tripSchema } from "../../lib/validation";
import { cn } from "../../lib/utils";
import { MyTrips } from "./my-trips";
import { ProviderBookings } from "./bookings";

type Field = {
  name: string;
  label: string;
  placeholder: string;
  numeric?: boolean;
};

const fields: Field[] = [
  {
    name: "departure",
    label: "Departure Location",
    placeholder: "Landmark University",
  },
  { name: "vehicle", label: "Vehicle type", placeholder: "Car" },
  { name: "load", label: "Load Allowance", placeholder: "1 Box and 1 Bag" },
  { name: "duration", label: "Trip Duration", placeholder: "8 hours" },
  {
    name: "destination",
    label: "Destination",
    placeholder: "Lugbe Park View, Abuja",
  },
  {
    name: "price",
    label: "Price Per Seat",
    placeholder: "18000",
    numeric: true,
  },
  { name: "seats", label: "Total seat", placeholder: "4", numeric: true },
  {
    name: "comfort",
    label: "Comfort Style",
    placeholder: "AC & Refresh Certified",
  },
];

type TripFormValues = {
  departure: string;
  vehicle: string;
  load: string;
  duration: string;
  destination: string;
  price: string;
  seats: string;
  comfort: string;
  departureDate: Date | null;
};

const initialValues: TripFormValues = {
  departure: "",
  vehicle: "",
  load: "",
  duration: "",
  destination: "",
  price: "",
  seats: "",
  comfort: "",
  departureDate: null,
};

const fieldPill =
  "w-full rounded-full border border-line-soft bg-surface px-[18px] py-3 text-sm text-ink outline-none transition placeholder:text-[#b4b8c0] focus:border-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.12)]";
const fieldError =
  "border-brandred focus:border-brandred focus:shadow-[0_0_0_3px_rgba(226,59,59,0.12)]";
const errorText = "text-[12px] font-medium text-brandred";

export function TransportProvider() {
  const { isProvider } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [reloadSignal, setReloadSignal] = useState(0);

  const formik = useFormik<TripFormValues>({
    initialValues,
    validationSchema: tripSchema,
    onSubmit: async (values, { setStatus, resetForm }) => {
      setStatus(undefined);
      try {
        await createTrip({
          from: values.departure.trim(),
          to: values.destination.trim(),
          pricePerSeat: Number(values.price),
          totalSeats: Number(values.seats),
          departureDate: values.departureDate!.toISOString(),
          vehicle: values.vehicle.trim() || undefined,
          loadAllowance: values.load.trim() || undefined,
          duration: values.duration.trim() || undefined,
          comfortStyle: values.comfort.trim() || undefined,
        });
        resetForm();
        setShowSuccess(true);
        setReloadSignal((n) => n + 1);
      } catch (err) {
        setStatus(
          err instanceof Error ? err.message : "Could not add the trip."
        );
      }
    },
  });

  type FieldName = keyof TripFormValues;
  const fieldErr = (name: FieldName) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;

  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), 2600);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  return (
    <main className="mx-auto w-full max-w-[1080px] flex-1 px-6 pt-14 pb-[72px]">
      <div className="mx-auto mb-11 max-w-[620px] text-center">
        <h1 className="mb-4 text-[40px] leading-[1.15] font-extrabold tracking-[-0.5px] text-ink max-[900px]:text-[32px] max-[600px]:text-[27px]">
          Add Trips with Ease
        </h1>
        <p className="mx-auto max-w-[460px] text-sm leading-relaxed text-muted">
          Easily add and edit your trips with no stress under 2 minutes
        </p>
      </div>

      {!isProvider ? (
        <section className="mx-auto max-w-[460px] rounded-2xl border border-line bg-surface px-8 py-10 text-center shadow-card">
          <h2 className="mb-2 text-lg font-bold text-ink">
            Provider sign-in required
          </h2>
          <p className="mb-6 text-sm text-muted">
            Sign in or create a provider account to add and manage your trips.
          </p>
          <Button
            variant="dark"
            className="px-8 py-3 text-[15px]"
            onClick={() => setShowAuth(true)}
          >
            Sign in / Sign up
          </Button>
        </section>
      ) : (
        <>
          <section className="mx-auto max-w-[760px] rounded-2xl border border-line bg-surface px-10 pt-7 pb-10 shadow-card max-[900px]:px-6">
            <h2 className="relative mb-7 pl-3.5 text-base font-bold text-ink before:absolute before:top-px before:bottom-px before:left-0 before:w-[5px] before:rounded-sm before:bg-ink">
              Add Trip
            </h2>

            <form onSubmit={formik.handleSubmit} noValidate>
              <div className="grid grid-cols-2 gap-x-8 gap-y-[22px] max-[600px]:grid-cols-1">
                {fields.map((field) => {
                  const name = field.name as FieldName;
                  return (
                    <label className="flex flex-col gap-2" key={field.name}>
                      <span className="text-[13px] font-semibold text-ink">
                        {field.label}
                      </span>
                      <input
                        type="text"
                        inputMode={field.numeric ? "numeric" : undefined}
                        className={cn(fieldPill, fieldErr(name) && fieldError)}
                        placeholder={field.placeholder}
                        {...formik.getFieldProps(field.name)}
                      />
                      {fieldErr(name) && (
                        <p className={errorText}>{fieldErr(name)}</p>
                      )}
                    </label>
                  );
                })}

                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-ink">
                    Departure Date
                  </span>
                  <DatePicker
                    value={formik.values.departureDate ?? undefined}
                    onChange={(date) => {
                      formik.setFieldValue("departureDate", date ?? null);
                      formik.setFieldTouched("departureDate", true);
                    }}
                    placeholder="Pick a date"
                    className={cn(
                      fieldErr("departureDate") &&
                        "border-brandred focus:border-brandred"
                    )}
                  />
                  {fieldErr("departureDate") && (
                    <p className={errorText}>{fieldErr("departureDate")}</p>
                  )}
                </label>
              </div>

              {formik.status && (
                <p className="mt-6 text-center text-[13px] font-medium text-brandred">
                  {formik.status}
                </p>
              )}

              <div className="mt-10 flex justify-center">
                <Button
                  variant="dark"
                  type="submit"
                  className="px-11 py-[13px] text-[15px] disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? "Adding…" : "Add Trip"}
                </Button>
              </div>
            </form>
          </section>

          <MyTrips reloadSignal={reloadSignal} />
          <ProviderBookings />
        </>
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

      {showSuccess && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgba(15,20,30,0.35)]"
          onClick={() => setShowSuccess(false)}
        >
          <div
            className="flex animate-pop flex-col items-center gap-4 rounded-2xl bg-surface px-10 py-7 text-center shadow-modal"
            role="status"
          >
            <p className="max-w-[220px] text-lg font-semibold text-ink">
              Your Trip has been added Successfully!
            </p>
            <span className="flex size-12 items-center justify-center rounded-full bg-brandgreen text-white">
              <CheckIcon />
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
