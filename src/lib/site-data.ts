// ============================================================================
// STATIC SITE DATA
// ============================================================================
// This is the single source of truth for content that used to live in
// Supabase (site settings, services, projects) — the site has no database or
// admin panel, so this file IS the CMS. Edit it directly and redeploy to
// change content.
// ============================================================================

import type { SiteSettings } from "./site.functions";
import { BLOG_POSTS } from "./blog-data";

// Online booking lives on ProsBuddy's own hosted page (not an iframe on
// /contact) so the booking flow can redirect to its own "Thank you" page and
// conversions can be tracked there. Every "Book online" / "Request service"
// button on the site links straight here.
export const BOOKING_URL =
  "https://api.prosbuddy.com/widget/bookings/charlotte-booking-best-sub-zero";

// Google My Maps map of completed jobs across the Charlotte area.
export const WORK_MAP_ID = "16hY74LjGSUYpC41daEK8d_7JM7z5-Vc";
export const WORK_MAP_URL = `https://www.google.com/maps/d/u/0/viewer?mid=${WORK_MAP_ID}&ll=35.17293199961214%2C-80.74606216054687&z=11`;
export const WORK_MAP_EMBED_URL = `https://www.google.com/maps/d/embed?mid=${WORK_MAP_ID}&ll=35.17293199961214%2C-80.74606216054687&z=11`;

// Google Business Profile ("Share profile" short link). Once the profile has reviews, set review_rating/review_count
// below and the landing page shows the stars automatically.
export const GOOGLE_PROFILE_URL = "https://share.google/zgI4sJhJVNkS0nOGs";

// Google Maps listing of the business (linked from the home page hero).
export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/8DUUNE6sawhbNNvS6";

// TODO: social_links is still empty — add the real Charlotte Google
// Reviews/Yelp/Instagram/Facebook/YouTube URLs once you have them.
export const siteSettings: SiteSettings = {
  business_name: "Best Sub-Zero & Viking Service",
  phone: "+1 (888) 988-8790",
  email: "info@bestsubzerovikingservices.com",
  address: null,
  hours: "Mon–Sun: 8:00 AM – 7:00 PM",
  diagnostic_fee: "$95, waived when the repair is completed",
  social_links: {},
  review_count: null,
  review_rating: null,
  yelp_review_count: null,
  yelp_review_rating: null,
};

type Service = {
  id: string;
  slug: string;
  title: string;
  brands: string[];
  category: string;
  short_description: string;
  description: string;
  image_url: string | null;
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
};

const now = new Date().toISOString();

export const services: Service[] = [
  {
    id: "svc-1",
    slug: "refrigerator-freezer-repair",
    title: "Refrigerator & Freezer Repair",
    brands: ["Sub-Zero", "Viking", "Thermador", "GE Monogram"],
    category: "Refrigeration",
    short_description: "Expert repair for built-in and freestanding refrigerators and freezers.",
    description:
      "We service Sub-Zero, Viking, Thermador and other premium built-in and freestanding refrigerators and freezers. Common issues we resolve include temperature problems, compressor failures, evaporator icing, condenser cleaning, control board faults, door seal replacement and drainage issues.",
    image_url: "/images/services/refrigerator-freezer-repair.webp",
    is_published: true,
    is_featured: true,
    sort_order: 1,
    created_at: now,
  },
  {
    id: "svc-2",
    slug: "wine-cooler-repair",
    title: "Wine Cooler Repair",
    brands: ["Sub-Zero", "Viking", "Thermador"],
    category: "Refrigeration",
    short_description: "Precision service for wine preservation units and dual-zone wine coolers.",
    description:
      "Wine coolers require careful diagnostics to protect your collection. We repair cooling systems, thermostats, dual-zone controls, humidity issues, door seals and lighting on Sub-Zero, Viking and other premium wine preservation units.",
    image_url: "/images/services/wine-cooler-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 2,
    created_at: now,
  },
  {
    id: "svc-3",
    slug: "ice-maker-repair",
    title: "Ice Maker Repair",
    brands: [
      "Sub-Zero",
      "Scotsman",
      "Hoshizaki",
      "U-Line",
      "Marvel",
      "KitchenAid",
      "GE Monogram",
      "Viking",
      "Manitowoc",
    ],
    category: "Refrigeration",
    short_description: "Repair for built-in and clear-ice ice makers.",
    description:
      "From dedicated built-in ice makers to in-refrigerator ice systems, we diagnose water inlet valves, ice mold heaters, augers, control modules and clear-ice production issues.",
    image_url: "/images/services/ice-maker-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 3,
    created_at: now,
  },
  {
    id: "svc-4",
    slug: "range-stove-repair",
    title: "Range & Stove Repair",
    brands: ["Viking", "Wolf", "Thermador", "Bertazzoni", "Dacor", "Blue Star"],
    category: "Cooking",
    short_description: "Gas and electric range and stove repair for premium brands.",
    description:
      "We repair gas and dual-fuel ranges, sealed burners, ignition modules, safety valves, oven igniters, electric elements and control boards on Viking, Wolf, Thermador, Bertazzoni, Dacor and Blue Star equipment.",
    image_url: "/images/services/range-stove-repair.webp",
    is_published: true,
    is_featured: true,
    sort_order: 4,
    created_at: now,
  },
  {
    id: "svc-5",
    slug: "oven-repair",
    title: "Oven Repair",
    brands: ["Wolf", "Viking", "Thermador", "Bosch", "Blue Star"],
    category: "Cooking",
    short_description: "Wall oven and range oven diagnostics and repair.",
    description:
      "Wall ovens, double ovens, convection and steam ovens — we address heating faults, thermostat calibration, door hinges, glass replacement, control boards and fan systems.",
    image_url: "/images/services/oven-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 5,
    created_at: now,
  },
  {
    id: "svc-6",
    slug: "cooktop-repair",
    title: "Cooktop Repair",
    brands: ["Wolf", "Viking", "Thermador", "Bosch", "Blue Star"],
    category: "Cooking",
    short_description: "Gas, induction and electric cooktop repair.",
    description:
      "Cooktop repair for gas, induction and radiant electric surfaces. We handle burner ignition, sealed-burner cleaning and rebuild, induction coil replacement, glass-top replacement and touch controls.",
    image_url: "/images/services/cooktop-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 6,
    created_at: now,
  },
  {
    id: "svc-7",
    slug: "range-hood-repair",
    title: "Range Hood & Ventilation Repair",
    brands: ["Wolf", "Viking", "Thermador", "Zephyr", "Vent-A-Hood", "Best", "Broan"],
    category: "Ventilation",
    short_description: "Repair for professional range hoods, blowers and downdraft ventilation.",
    description:
      "We service internal and external blowers, downdraft systems, lighting, dampers and controls on professional-grade range hoods, as well as everyday wall-mount, under-cabinet and island hoods from Zephyr, Vent-A-Hood, Best and Broan.",
    image_url: "/images/services/range-hood-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 7,
    created_at: now,
  },
  {
    id: "svc-8",
    slug: "outdoor-kitchen-bbq-repair",
    title: "Outdoor Kitchen & BBQ Repair",
    brands: ["Wolf", "Viking", "Sub-Zero"],
    category: "Outdoor",
    short_description: "Repair for outdoor grills, outdoor refrigeration and BBQ islands.",
    description:
      "We repair outdoor grills, outdoor refrigeration, warming drawers and outdoor kitchen components — burners, ignition, gas systems and weather-related failures.",
    image_url: "/images/services/outdoor-kitchen-bbq-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 8,
    created_at: now,
  },
  {
    id: "svc-9",
    slug: "warming-drawer-repair",
    title: "Warming Drawer & Food Warmer Repair",
    brands: ["Wolf", "Viking", "Thermador"],
    category: "Cooking",
    short_description: "Precise repair for built-in warming drawers.",
    description:
      "Warming drawer heating elements, controls, thermostats and drawer mechanisms serviced on Wolf, Viking and Thermador units.",
    image_url: "/images/services/warming-drawer-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 9,
    created_at: now,
  },
  {
    id: "svc-10",
    slug: "microwave-repair",
    title: "Microwave Repair",
    brands: ["Wolf", "Viking", "Thermador", "GE Monogram", "Sharp", "Bosch", "KitchenAid", "GE"],
    category: "Cooking",
    short_description: "Built-in, over-the-range, drawer and speed-oven microwave repair.",
    description:
      "We repair built-in and over-the-range microwaves, drawer microwaves, speed ovens and convection microwaves, including magnetrons, high-voltage components, door interlocks, turntable motors and control boards.",
    image_url: "/images/services/microwave-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 10,
    created_at: now,
  },
  {
    id: "svc-11",
    slug: "preventive-maintenance",
    title: "Preventive Maintenance & Diagnostics",
    brands: [
      "Sub-Zero",
      "Viking",
      "Wolf",
      "Thermador",
      "Bosch",
      "Dacor",
      "GE Monogram",
      "Bertazzoni",
      "Blue Star",
    ],
    category: "Maintenance",
    short_description: "Scheduled maintenance to extend the life of premium appliances.",
    description:
      "Preventive maintenance for refrigeration and cooking appliances: condenser cleaning, seal inspection, calibration, safety checks and full diagnostics to prevent costly failures.",
    image_url: "/images/services/preventive-maintenance.webp",
    is_published: true,
    is_featured: true,
    sort_order: 11,
    created_at: now,
  },
  {
    id: "svc-12",
    slug: "washing-machine-dryer-repair",
    title: "Washing Machine & Dryer Repair",
    brands: [
      "Whirlpool",
      "Maytag",
      "GE",
      "Kenmore",
      "Bosch",
      "Electrolux",
      "Miele",
      "Asko",
      "Speed Queen",
    ],
    category: "Laundry",
    short_description:
      "Repair for front-load and top-load washing machines and gas or electric dryers.",
    description:
      "We repair washing machines and dryers from Whirlpool, Maytag, GE, Kenmore, Bosch, Electrolux, Miele, Asko and Speed Queen. Common washer issues we resolve include units that won't drain or spin, leaks, door lock and latch failures, noisy bearings and control board faults. On dryers, we diagnose no-heat problems, worn drum belts, faulty thermal fuses and igniters, and vent and airflow issues. We do not service LG or Samsung laundry appliances.",
    image_url: "/images/services/washing-machine-dryer-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 12,
    created_at: now,
  },
  {
    id: "svc-13",
    slug: "dishwasher-repair",
    title: "Dishwasher Repair",
    brands: [
      "Bosch",
      "Miele",
      "Thermador",
      "Cove",
      "KitchenAid",
      "Whirlpool",
      "GE",
      "Fisher & Paykel",
      "Asko",
    ],
    category: "Kitchen Cleanup",
    short_description:
      "Repair for built-in and panel-ready dishwashers that won't drain, clean or start.",
    description:
      "We repair built-in, panel-ready and drawer dishwashers from Bosch, Miele, Thermador, Cove, KitchenAid, Whirlpool, GE, Fisher & Paykel and Asko. Common issues we resolve include dishwashers that won't drain, leaks, poor cleaning or drying, error codes, door latch failures, and faulty pumps, water inlet valves, heating elements and control boards.",
    image_url: "/images/services/dishwasher-repair.webp",
    is_published: true,
    is_featured: false,
    sort_order: 13,
    created_at: now,
  },
  {
    id: "svc-14",
    slug: "garbage-disposal-repair",
    title: "Garbage Disposal Repair",
    brands: ["InSinkErator", "Waste King", "Moen", "KitchenAid"],
    category: "Kitchen Cleanup",
    short_description: "Repair and replacement for jammed, leaking or humming garbage disposals.",
    description:
      "We repair garbage disposals from InSinkErator, Waste King, Moen and KitchenAid — jammed or humming units, disposals that won't turn on, tripped reset switches, leaks at the sink flange or drain connections, and worn or seized motors. If a disposal can't be repaired economically, we'll tell you upfront.",
    image_url: "/images/services/garbage-disposal-repair-v2.webp",
    is_published: true,
    is_featured: false,
    sort_order: 14,
    created_at: now,
  },
];

type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  brands: string[];
  service_area: string | null;
  image_urls: string[];
  completed_on: string | null;
  is_published: boolean;
  created_at: string;
};

export const projects: Project[] = [
  {
    id: "prj-1",
    slug: "subzero-built-in-refrigerator-repair",
    title: "Sub-Zero Built-In Refrigerator & Freezer Repair",
    description:
      "Diagnostics and repair on a Sub-Zero built-in column refrigerator and freezer — restored proper cooling and food storage on both sides.",
    brands: ["Sub-Zero"],
    service_area: null,
    image_urls: [
      "/images/projects/subzero-built-in-refrigerator-repair-1.webp",
      "/images/projects/subzero-built-in-refrigerator-repair-2.webp",
      "/images/projects/subzero-built-in-refrigerator-repair-3.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
  {
    id: "prj-2",
    slug: "subzero-side-by-side-refrigerator-repair",
    title: "Sub-Zero Side-by-Side Refrigerator Repair",
    description:
      "Full-service repair on a built-in Sub-Zero side-by-side refrigerator, keeping both the fridge and freezer sides fully stocked and running.",
    brands: ["Sub-Zero"],
    service_area: null,
    image_urls: [
      "/images/projects/subzero-side-by-side-refrigerator-repair-1.webp",
      "/images/projects/subzero-side-by-side-refrigerator-repair-2.webp",
      "/images/projects/subzero-side-by-side-refrigerator-repair-3.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
  {
    id: "prj-3",
    slug: "viking-wine-cooler-repair",
    title: "Viking Wine Cooler Repair",
    description:
      "Refrigerant system diagnostics and repair on a built-in Viking wine cooler column, restoring proper temperature control for a wine collection.",
    brands: ["Viking"],
    service_area: null,
    image_urls: [
      "/images/projects/viking-wine-cooler-repair-1.webp",
      "/images/projects/viking-wine-cooler-repair-2.webp",
      "/images/projects/viking-wine-cooler-repair-3.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
  {
    id: "prj-4",
    slug: "viking-range-refrigerator-repair",
    title: "Viking Range & Refrigerator Repair",
    description:
      "Combined service call: range and oven repair alongside a refrigerator/freezer check, completed in a single visit.",
    brands: ["Viking"],
    service_area: null,
    image_urls: [
      "/images/projects/viking-range-refrigerator-repair-1.webp",
      "/images/projects/viking-range-refrigerator-repair-2.webp",
      "/images/projects/viking-range-refrigerator-repair-3.webp",
      "/images/projects/viking-range-refrigerator-repair-4.webp",
      "/images/projects/viking-range-refrigerator-repair-5.webp",
      "/images/projects/viking-range-refrigerator-repair-6.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
  {
    id: "prj-5",
    slug: "built-in-refrigerator-repair",
    title: "Built-In Refrigerator Repair",
    description:
      "Refrigerator repair for a busy family kitchen — back up and running for daily use.",
    brands: ["Sub-Zero"],
    service_area: null,
    image_urls: [
      "/images/projects/built-in-refrigerator-repair-1.webp",
      "/images/projects/built-in-refrigerator-repair-2.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
  {
    id: "prj-6",
    slug: "outdoor-kitchen-bbq-grill-repair",
    title: "Outdoor Kitchen BBQ Grill Repair",
    description:
      "Burner, ignition and grate service on a built-in outdoor kitchen grill, restoring even heat across the cooking surface.",
    brands: ["Viking"],
    service_area: null,
    image_urls: [
      "/images/projects/outdoor-kitchen-bbq-grill-repair-1.webp",
      "/images/projects/outdoor-kitchen-bbq-grill-repair-2.webp",
      "/images/projects/outdoor-kitchen-bbq-grill-repair-3.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
  {
    id: "prj-7",
    slug: "viking-range-repair",
    title: "Viking Range Repair",
    description:
      "Freestanding Viking range repair — diagnosed and resolved a heating fault and restored full function.",
    brands: ["Viking"],
    service_area: null,
    image_urls: [
      "/images/projects/viking-range-repair-1.webp",
      "/images/projects/viking-range-repair-2.webp",
      "/images/projects/viking-range-repair-3.webp",
    ],
    completed_on: null,
    is_published: true,
    created_at: now,
  },
];

export type BlogPostRow = {
  id: string;
  slug: string;
  title: string;
  meta_description: string;
  hero_image: string | null;
  paragraphs: string[];
  is_published: boolean;
  source: string;
  published_at: string;
  created_at: string;
};

// Mirrors the old blog_posts table shape. Content itself still lives in
// blog-data.ts (single source of truth) — this just adapts it to the row
// shape the rest of the app (post.$slug.tsx, blog.tsx, sitemap.xml) expects.
export const blogPosts: BlogPostRow[] = BLOG_POSTS.map((p) => ({
  id: p.slug,
  slug: p.slug,
  title: p.title,
  meta_description: p.metaDescription,
  hero_image: p.heroImage,
  paragraphs: p.paragraphs,
  is_published: true,
  source: "manual",
  published_at: p.publishedAt,
  created_at: p.publishedAt,
}));
