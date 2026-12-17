import { Link } from "@tanstack/react-router";
import logoSrc from "@/assets/case-logo.webp";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      onClick={() => setTimeout(() => window.scrollTo({ top: 0 }), 50)}
      className={`flex min-w-0 items-center gap-2.5 leading-none sm:gap-3 ${className}`}
      aria-label="CASE — Cardiac Athletic Society of Edmonton, home"
    >
      <span className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
        <img
          src={logoSrc}
          alt=""
          width={256}
          height={250}
          className="h-full w-full object-contain mix-blend-multiply"
        />
        <span aria-hidden="true" className="absolute -bottom-0.5 -right-1 rounded-full bg-background px-0.5 text-[11px] font-bold leading-4 text-primary shadow-sm">©</span>
      </span>
      <span className="max-w-[150px] text-[12px] font-bold leading-snug text-primary sm:max-w-[170px] sm:text-[13px]">
        Cardiac Athletic Society of Edmonton
      </span>
    </Link>
  );
}
