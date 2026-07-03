import { cn } from "@/lib/utils";

export default function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="9" fill={dark ? "#ffffff" : "#0F2A4D"} fillOpacity={dark ? 0.1 : 1} />
        <path
          d="M9 17.5c1.5 3 4 5 7 5s5.5-2 7-5"
          stroke="#0FA968"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="16" cy="11.5" r="3.2" fill="#0FA968" />
      </svg>
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          dark ? "text-white" : "text-navy"
        )}
      >
        Netalo
      </span>
    </div>
  );
}
