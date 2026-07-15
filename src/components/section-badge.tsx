import clsx from "clsx";

/**
 * Identificador de section: círculo numerado + pill com o nome.
 * `variant="dark"` inverte as cores para sections de fundo escuro.
 */
export default function SectionBadge({
  number,
  label,
  variant = "light",
  className,
}: {
  number: string;
  label: string;
  variant?: "light" | "dark";
  className?: string;
}) {
  const dark = variant === "dark";

  return (
    <div className={clsx("flex items-center gap-3", className)}>
      <span
        className={clsx(
          "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold sm:h-7 sm:w-7 sm:text-[12px]",
          dark ? "bg-white text-gray-900" : "bg-gray-900 text-white"
        )}
      >
        {number}
      </span>
      <span
        className={clsx(
          "rounded-full border px-3 py-1 text-[12px] font-medium sm:px-4 sm:py-1.5 sm:text-[13px]",
          dark ? "border-white/25 text-white" : "border-gray-300 text-gray-900"
        )}
      >
        {label}
      </span>
    </div>
  );
}
