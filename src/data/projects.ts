/**
 * Flight vehicles.
 *
 * All numbers below are carried over verbatim from the previous site.
 * To add a new rocket: copy a block, change the `slug`, and it automatically
 * appears on /projects and gets its own page at /projects/<slug>.
 */

export type Spec = { label: string; value: string; note?: string };

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  status: "Flown" | "In development" | "Planned";
  term: string;
  image: string;
  summary: string;
  /** Headline numbers shown on the card and in the detail hero. */
  headline: Spec[];
  /** Full spec table on the detail page. */
  specs: Spec[];
  avionics: string[];
  highlights: string[];
  gallery?: string[];
};

export const projects: Project[] = [
  {
    slug: "double-or-nothing",
    name: "Double or Nothing",
    subtitle: "Two-stage high-powered rocket",
    status: "Flown",
    term: "Spring 2026",
    image: "/images/gallery/double_nothing_group.jpg",
    summary:
      "Our first complete two-stage rocket, built by more than 20 team members. The 5-foot vehicle reached over 10,000 ft, and its flight data is helping us scale future vehicles.",
    headline: [
      { label: "Apogee", value: "10,116.75", note: "ft" },
      { label: "Max velocity", value: "Mach 0.93" },
      { label: "Stages", value: "2" },
    ],
    specs: [
      { label: "Configuration", value: "Two-stage, in-line" },
      { label: "Length", value: "5 ft" },
      { label: "Team", value: "20+ members" },
      { label: "Apogee", value: "10,116.75 ft AGL" },
      { label: "Maximum velocity", value: "Mach 0.93" },
      { label: "Staging method", value: "Pyrodex pellet sustainer ignition" },
      { label: "Avionics redundancy", value: "Triple redundant" },
      { label: "Flight date", value: "Spring 2026" },
      { label: "Outcome", value: "Successful — nominal staging and recovery" },
    ],
    avionics: [
      "Featherweight Blue Raven",
      "PerfectFlite EasyMini",
      "Custom ESP32-S3 flight computer",
    ],
    highlights: [
      "First complete two-stage rocket built by the club.",
      "More than 20 team members contributed to the 5-foot vehicle.",
      "Three fully independent flight computers flown simultaneously to cross-validate altitude and event timing.",
      "Flight data is informing the scale-up of future vehicles.",
    ],
    gallery: [
      "/images/gallery/doublenothing/db1.jpeg",
      "/images/gallery/doublenothing/db2.jpeg",
      "/images/gallery/doublenothing/db3.jpeg",
      "/images/gallery/doublenothing/db4.jpg",
      "/images/gallery/doublenothing/db5.JPG",
    ],
  },
  {
    slug: "hardy-darty",
    name: "Hardy Darty",
    subtitle: "High-powered rocket",
    status: "Flown",
    term: "Fall 2025",
    image: "/images/gallery/hardy_darty_group.JPG",
    summary:
      "Hardy Darty reached 9,200 ft, accelerated to 27G, and flew at Mach 1. The Fall 2025 project was the club's first step toward multi-stage flights.",
    headline: [
      { label: "Apogee", value: "9,200", note: "ft" },
      { label: "Max acceleration", value: "27G" },
      { label: "Thrust", value: "250", note: "lb" },
    ],
    specs: [
      { label: "Apogee", value: "9,200 ft" },
      { label: "Maximum acceleration", value: "27G" },
      { label: "Maximum velocity", value: "Mach 1" },
      { label: "Thrust", value: "250 lb" },
      { label: "Recovery", value: "Dual-parachute (drogue + main)" },
      { label: "Flight date", value: "Fall 2025" },
      { label: "Project milestone", value: "First step toward multi-stage flights" },
    ],
    avionics: ["Featherweight Blue Raven", "Custom ESP32-S3 flight computer"],
    highlights: [
      "Reached an apogee of 9,200 ft.",
      "Reached 27G and Mach 1 in flight.",
      "Delivered 250 lb of thrust.",
      "Established a foundation for the club's multi-stage flight program.",
    ],
    gallery: [
      "/images/gallery/hardydarty/hd2.jpg",
      "/images/gallery/hardydarty/hd3.jpg",
      "/images/gallery/hardydarty/hd4.jpg",
      "/images/gallery/hardydarty/hd5.jpg",
      "/images/gallery/hardydarty/hd6.jpg",
      "/images/gallery/hardydarty/hd7.jpg",
      "/images/gallery/hardydarty/hd8.JPG",
      "/images/gallery/hardydarty/hd9.JPG",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
