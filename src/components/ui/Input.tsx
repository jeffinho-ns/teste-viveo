import { InputHTMLAttributes, ReactNode, forwardRef, useId } from "react";
import { cn } from "@/lib/cn";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helper?: string;
  endAdornment?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, error, helper, endAdornment, className, id, ...props },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-zinc-700"
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          "flex items-center gap-2 rounded-lg border bg-white px-3 transition-colors focus-within:ring-2 focus-within:ring-offset-1",
          hasError
            ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-200"
            : "border-zinc-300 focus-within:border-blue-500 focus-within:ring-blue-200",
        )}
      >
        <input
          ref={ref}
          id={inputId}
          aria-invalid={hasError || undefined}
          aria-describedby={
            hasError
              ? `${inputId}-error`
              : helper
                ? `${inputId}-helper`
                : undefined
          }
          className={cn(
            "h-11 w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400",
            className,
          )}
          {...props}
        />
        {endAdornment}
      </div>

      {hasError ? (
        <p id={`${inputId}-error`} className="text-xs text-red-600">
          {error}
        </p>
      ) : helper ? (
        <p id={`${inputId}-helper`} className="text-xs text-zinc-500">
          {helper}
        </p>
      ) : null}
    </div>
  );
});
