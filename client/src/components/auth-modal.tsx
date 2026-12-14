import { useState } from "react";
import { useFormik } from "formik";
import { useAuth } from "../lib/auth-context";
import { loginSchema, signupSchema } from "../lib/validation";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { CloseIcon } from "./icons";

type AuthModalProps = {
  onClose: () => void;
};

type Mode = "login" | "signup";

const fieldInput =
  "w-full rounded-lg border border-line-soft bg-surface px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-[#b4b8c0] focus:border-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.12)]";
const fieldError =
  "border-brandred focus:border-brandred focus:shadow-[0_0_0_3px_rgba(226,59,59,0.12)]";
const errorText = "text-[12px] font-medium text-brandred";

const tab = (active: boolean) =>
  `flex-1 cursor-pointer rounded-lg py-2 text-[13px] font-semibold transition-colors ${
    active ? "bg-blue text-white" : "text-muted hover:text-ink"
  }`;

export function AuthModal({ onClose }: AuthModalProps) {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<Mode>("login");

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: mode === "signup" ? signupSchema : loginSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus(undefined);
      try {
        if (mode === "login") {
          await login(values.email.trim(), values.password);
        } else {
          await signup(
            values.name.trim(),
            values.email.trim(),
            values.password
          );
        }
        onClose();
      } catch (err) {
        setStatus(
          err instanceof Error ? err.message : "Authentication failed."
        );
      }
    },
  });

  type FieldName = keyof typeof formik.values;
  const fieldErr = (name: FieldName) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;
  const inputCls = (name: FieldName) =>
    cn(fieldInput, fieldErr(name) && fieldError);

  const switchMode = (next: Mode) => {
    setMode(next);
    formik.setStatus(undefined);
    formik.setErrors({});
    formik.setTouched({});
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-start justify-center overflow-y-auto bg-[rgba(15,20,30,0.45)] px-4 py-8"
      onClick={onClose}
    >
      <div
        className="m-auto w-full max-w-[400px] rounded-2xl bg-surface p-6 shadow-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="auth-title"
            className="relative pl-3 text-lg font-bold text-ink before:absolute before:inset-y-0.5 before:left-0 before:w-1 before:rounded-sm before:bg-blue"
          >
            Provider Access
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

        <p className="mb-4 text-[12.5px] text-muted">
          Sign in to add and manage your trips.
        </p>

        <div className="mb-5 flex gap-1 rounded-xl bg-chip p-1">
          <button
            type="button"
            className={tab(mode === "login")}
            onClick={() => switchMode("login")}
          >
            Log in
          </button>
          <button
            type="button"
            className={tab(mode === "signup")}
            onClick={() => switchMode("signup")}
          >
            Sign up
          </button>
        </div>

        <form className="flex flex-col gap-4" onSubmit={formik.handleSubmit}>
          {mode === "signup" && (
            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-ink">
                Provider Name
              </span>
              <input
                type="text"
                className={inputCls("name")}
                placeholder="God's Time Transport"
                {...formik.getFieldProps("name")}
              />
              {fieldErr("name") && (
                <p className={errorText}>{fieldErr("name")}</p>
              )}
            </label>
          )}

          <label className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-ink">Email</span>
            <input
              type="email"
              className={inputCls("email")}
              placeholder="you@company.com"
              {...formik.getFieldProps("email")}
            />
            {fieldErr("email") && (
              <p className={errorText}>{fieldErr("email")}</p>
            )}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-ink">Password</span>
            <input
              type="password"
              className={inputCls("password")}
              placeholder="••••••••"
              {...formik.getFieldProps("password")}
            />
            {fieldErr("password") && (
              <p className={errorText}>{fieldErr("password")}</p>
            )}
          </label>

          {formik.status && (
            <p className={cn(errorText, "text-center")}>{formik.status}</p>
          )}

          <Button
            type="submit"
            className="w-full py-3 text-[15px] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting
              ? "Please wait…"
              : mode === "login"
                ? "Log in"
                : "Create account"}
          </Button>
        </form>
      </div>
    </div>
  );
}
