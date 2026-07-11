"use client";

import Link from "next/link";
import clsx from "clsx";

const ALIGN = {
  start: "items-start text-left",
  center: "items-center text-center",
  end: "items-end text-right",
} as const;

/**
 * Texto que gira em 3D no hover (rotateX 90°), revelando uma segunda
 * label vinda de baixo. Passe `href` para virar link.
 */
export default function PerspectiveText({
  label,
  label2,
  href,
  className,
  alignItems = "center",
}: {
  label: string;
  label2?: string;
  href?: string;
  className?: string;
  alignItems?: keyof typeof ALIGN;
}) {
  const first =
    "transition-all duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] uppercase group-hover:-translate-y-full group-hover:opacity-0";
  const second =
    "absolute transition-all duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] uppercase origin-bottom [transform:rotateX(-90deg)_translateY(50%)] opacity-0 group-hover:opacity-100";

  return (
    <div className="group h-full w-full [perspective:600px]">
      <div
        className={clsx(
          "relative flex h-full w-full flex-col justify-center [transform-style:preserve-3d] transition-transform duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:[transform:rotateX(90deg)]",
          ALIGN[alignItems],
          className
        )}
      >
        {href ? (
          <>
            <Link scroll={false} href={href} aria-label={`Navigate to ${label}`} className={first}>
              {label}
            </Link>
            <Link scroll={false} href={href} aria-label={`Navigate to ${label2 || label}`} className={second} tabIndex={-1}>
              {label2 || label}
            </Link>
          </>
        ) : (
          <>
            <p className={first}>{label}</p>
            <p className={second}>{label2 || label}</p>
          </>
        )}
      </div>
    </div>
  );
}
