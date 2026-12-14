import { useState, type CSSProperties } from "react";
import * as Popover from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatDate } from "../../lib/format";

type DatePickerProps = {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  disablePast?: boolean;
};

// Theme react-day-picker to the app's blue palette.
const rdpVars = {
  "--rdp-accent-color": "#2563eb",
  "--rdp-accent-background-color": "#eaf1fb",
  "--rdp-today-color": "#2563eb",
  "--rdp-day-width": "2.25rem",
  "--rdp-day-height": "2.25rem",
} as CSSProperties;

export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  className,
  disablePast = true,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className={cn(
            "flex w-full items-center gap-2 rounded-full border border-line-soft bg-surface px-[18px] py-3 text-left text-sm outline-none transition focus:border-blue focus:shadow-[0_0_0_3px_rgba(37,99,235,0.12)]",
            value ? "text-ink" : "text-[#b4b8c0]",
            className
          )}
        >
          <CalendarIcon className="size-4 shrink-0 text-muted" />
          {value ? formatDate(value) : placeholder}
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={6}
          className="z-[140] rounded-xl border border-line bg-surface p-3 text-ink shadow-modal"
        >
          <DayPicker
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date);
              if (date) setOpen(false);
            }}
            showOutsideDays
            disabled={disablePast ? { before: today } : undefined}
            style={rdpVars}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
