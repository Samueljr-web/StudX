import { useAuth } from "../lib/auth-context";

export type View = "provider" | "student";

type NavbarProps = {
  view: View;
  onChange: (view: View) => void;
};

const tabBase =
  "relative cursor-pointer bg-transparent px-0.5 py-1 text-[15px] transition-colors";

export function Navbar({ view, onChange }: NavbarProps) {
  const { isProvider, user, logout } = useAuth();

  const tab = (active: boolean) =>
    `${tabBase} ${
      active
        ? "font-semibold text-ink after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded after:bg-ink"
        : "text-muted hover:text-ink"
    }`;

  return (
    <header className="relative border-b border-line bg-surface px-6 py-[18px]">
      <nav className="flex justify-center gap-12" aria-label="Select role">
        <button
          type="button"
          className={tab(view === "provider")}
          onClick={() => onChange("provider")}
        >
          Transport Provider
        </button>
        <button
          type="button"
          className={tab(view === "student")}
          onClick={() => onChange("student")}
        >
          Student
        </button>
      </nav>

      {isProvider && user && (
        <div className="absolute top-1/2 right-6 flex -translate-y-1/2 items-center gap-3">
          <span className="text-[13px] text-muted max-[700px]:hidden">
            {user.name}
          </span>
          <button
            type="button"
            onClick={logout}
            className="cursor-pointer rounded-lg border border-line px-3 py-1.5 text-[12.5px] font-semibold text-body transition-colors hover:bg-chip"
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}
