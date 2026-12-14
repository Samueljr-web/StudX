import * as Yup from "yup";

const phone = (label: string) =>
  Yup.string()
    .trim()
    .required(`${label} is required`)
    .matches(
      /^\+?[0-9\s-]+$/,
      `${label} can only contain digits, spaces, + and -`
    )
    .test(
      "ng-phone",
      `Enter a valid ${label.toLowerCase()} (11 digits, e.g. 0803 443 4328)`,
      (value) => {
        // Reduce to the 10-digit national part (local 0…, +234/234…, or bare)
        // and require exactly 10 — i.e. a full Nigerian number.
        let digits = (value ?? "").replace(/\D/g, "");
        if (digits.startsWith("234")) digits = digits.slice(3);
        else if (digits.startsWith("0")) digits = digits.slice(1);
        return digits.length === 10;
      }
    );

export const bookingSchema = Yup.object({
  passengerName: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .required("Passenger name is required"),
  phone: phone("Phone number"),
  emergencyContact: phone("Emergency contact"),
});

export const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export const signupSchema = loginSchema.shape({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .required("Provider name is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export const tripSchema = Yup.object({
  departure: Yup.string().trim().required("Departure location is required"),
  destination: Yup.string().trim().required("Destination is required"),
  price: Yup.string()
    .required("Price per seat is required")
    .matches(/^\d+$/, "Price must be a whole number (digits only)"),
  seats: Yup.string()
    .required("Total seats is required")
    .matches(/^[1-9]\d*$/, "Enter a whole number of at least 1"),
  departureDate: Yup.date()
    .typeError("Pick a departure date")
    .required("Pick a departure date"),
  vehicle: Yup.string(),
  load: Yup.string(),
  duration: Yup.string(),
  comfort: Yup.string(),
});
