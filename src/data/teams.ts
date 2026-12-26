/**
 * Subteams.
 */

export type Team = {
  slug: string;
  name: string;
  blurb: string;
  description: string;
  work: string[];
  tools: string[];
};

export const teams: Team[] = [
  {
    slug: "structures",
    name: "Structures",
    blurb: "The airframe, fins, couplers and hardware that hold the rocket together.",
    description:
      "Structures designs and manufactures the load-bearing structure of every vehicle. The team handles fin geometry, coupler joints, composite layups, bulkheads and the fabrication needed to get each rocket off the pad.",
    work: [
      "Fin design, flutter analysis and reinforcement",
      "Composite layups and fiberglass/carbon tube fabrication",
      "Coupler, bulkhead and shear-pin joint design",
      "Machining, 3D printing and shop fabrication",
    ],
    tools: ["SolidWorks", "Fusion 360", "Composite layup", "CNC & lathe work", "FDM printing"],
  },
  {
    slug: "avionics",
    name: "Avionics",
    blurb: "Custom flight computers, sensor stacks, telemetry and the firmware that flies them.",
    description:
      "Avionics builds the electronics that make flight decisions. The team designs and flies a custom ESP32-S3 flight computer alongside commercial units, handles PCB layout and assembly, and writes the embedded firmware for event detection and data logging.",
    work: [
      "PCB schematic capture and board layout",
      "Embedded firmware for apogee and staging detection",
      "Barometric and IMU sensor fusion",
      "Ground station and live telemetry downlink",
    ],
    tools: ["KiCad", "ESP32-S3", "C/C++", "Python", "Soldering & bring-up"],
  },
];

export function getTeam(slug: string) {
  return teams.find((t) => t.slug === slug);
}
