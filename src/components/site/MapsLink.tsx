import { MapPin } from "lucide-react";
import { GOOGLE_MAPS_URL } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** "Find us on Google Maps" link for hero blocks. `dark` is for photo backgrounds. */
export function MapsLink({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <a
      href={GOOGLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "mt-3 flex w-fit items-center gap-2 text-sm font-medium underline underline-offset-4",
        variant === "dark"
          ? "text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] hover:text-white/80"
          : "text-accent hover:text-accent/80",
      )}
    >
      <MapPin className="h-4 w-4" aria-hidden /> Find us on Google Maps
    </a>
  );
}
