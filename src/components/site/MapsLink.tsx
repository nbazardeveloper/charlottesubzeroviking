import { ArrowUpRight } from "lucide-react";
import { GoogleIcon } from "@/components/site/BrandIcons";
import { GOOGLE_MAPS_URL } from "@/lib/site-data";

/** "Find us on Google Maps" button for hero blocks, readable on photos and light backgrounds. */
export function MapsLink() {
  return (
    <a
      href={GOOGLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-5 flex w-fit items-center gap-3 rounded-xl border border-black/10 bg-white py-3 pl-3 pr-4 text-left shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
    >
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-black/5 bg-white shadow-sm">
        <GoogleIcon className="h-7 w-7" />
      </span>
      <span>
        <span className="block text-base font-semibold leading-tight text-neutral-900">
          Find us on Google Maps
        </span>
        <span className="mt-1 block text-xs text-neutral-600">View our business profile</span>
      </span>
      <ArrowUpRight
        className="ml-1 h-5 w-5 flex-shrink-0 text-neutral-500 transition group-hover:text-neutral-900"
        aria-hidden
      />
    </a>
  );
}
