import type { Metadata } from "next";
import Image from "next/image";
import { Button, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CTABand, PageHero, StatsRow } from "@/components/sections";
import { sponsorBenefits, sponsorTiers } from "@/data/content";
import { site, withBasePath } from "@/data/site";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Partner with the University of Cincinnati Rocketry Club. Sponsorship funds motors, composites and avionics — and puts your brand on hardware that flies.",
};

const why = [
  {
    title: "Reach engineers before they graduate",
    body: "Our members are aerospace, mechanical, electrical and computer science students who learn by designing, building and flying real hardware. Resume book access is included at the $1,000+ level.",
  },
  {
    title: "Your support is visible",
    body: "Sponsors receive a social media highlight and website recognition. At the $1,000+ level, the sponsorship packet also includes a logo on the rocket.",
  },
  {
    title: "Fuel the next campaign",
    body: "Support goes toward the motors, materials and avionics behind our high-powered rockets and the students who build them.",
  },
  {
    title: "Support a UC student org directly",
    body: "We are a registered student organisation at the University of Cincinnati. Contributions go straight into hardware, travel and the students building it.",
  },
];

const sponsors = [
  { name: "Relativity", logo: "/images/brand/relativity-logo-square.png", enlarge: true },
  { name: "Designfusion", logo: "/images/brand/designfusion.png" },
  { name: "GreyLabs", logo: "/images/brand/greylabs.png" },
  { name: "Tribunal", logo: "/images/brand/tribunal.png" },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sponsorship"
        title="Put your name on something that leaves the ground."
        description="Motors, composites, avionics and travel are expensive, and student org budgets do not cover them. Sponsors are the reason our rockets fly — and they get a genuine return for it."
      >
        <div className="flex flex-wrap gap-3">
          <Button href={withBasePath(site.sponsorshipPacket)} download>
            Download the packet
          </Button>
          <Button href="/contact" variant="secondary">
            Talk to us
          </Button>
        </div>
      </PageHero>

      <StatsRow />

      {/* Why sponsor */}
      <section className="py-24 sm:py-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="Why sponsor us"
            title="What you get back."
            description="This is not a donation with a thank-you note. It is a partnership with students designing, building and flying high-powered rockets."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {why.map((w, i) => (
              <Reveal
                key={w.title}
                delay={i * 100}
                className="rounded-2xl border border-line bg-surface p-8"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-bold">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{w.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* What sponsorship supports */}
      <section className="pb-24 sm:pb-32">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="What it supports"
                title="Help build the next vehicle."
                description="Sponsorship supports the hardware and work behind our high-powered rocketry program."
              />
            </Reveal>

            <Reveal delay={140} className="lg:col-span-6 lg:col-start-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Motors and propulsion", "Powering high-powered and multi-stage flights."],
                  ["Airframe materials", "Building and testing the structures that fly."],
                  ["Avionics", "Equipping vehicles with flight computers and electronics."],
                  ["Project development", "Supporting the students and work behind each vehicle."],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-2xl border border-line bg-surface p-6">
                    <h3 className="font-semibold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Tiers */}
      <section className="pb-24 sm:pb-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="Tiers"
            title="Benefits by contribution level."
            align="center"
          />

          <Reveal delay={100} className="mt-14 overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full min-w-[700px] table-fixed border-collapse">
              <thead>
                <tr className="border-b border-uc/50">
                  <th
                    scope="col"
                    className="w-[46%] px-6 py-5 text-left font-mono text-[10px] uppercase tracking-[0.16em] text-dim"
                  >
                    Benefit
                  </th>
                  {sponsorTiers.map((tier) => (
                    <th
                      key={tier}
                      scope="col"
                      className="px-4 py-5 text-center font-display text-base font-bold text-ink sm:text-lg"
                    >
                      {tier}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sponsorBenefits.map((benefit) => (
                  <tr key={benefit.label} className="border-b border-line last:border-0">
                    <th
                      scope="row"
                      className={`px-6 py-4 text-left text-sm font-medium sm:text-base ${
                        benefit.fromTier === 0
                          ? "text-uc-light"
                          : benefit.fromTier === 1
                            ? "text-amber-400"
                            : "text-ink"
                      }`}
                    >
                      {benefit.label}
                    </th>
                    {sponsorTiers.map((tier, tierIndex) => {
                      const included = tierIndex >= benefit.fromTier;
                      return (
                        <td
                          key={tier}
                          aria-label={included ? "Included" : "Not included"}
                          className="px-4 py-4 text-center"
                        >
                          {included && (
                            <span
                              aria-hidden
                              className={`mx-auto block h-3 w-3 rounded-full ${benefit.color}`}
                            />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <p className="mt-6 text-center text-sm leading-relaxed text-muted">
            Materials, software and services count toward a sponsorship tier at their monetary
            value. Donations by mail can be sent to
          </p>
          <address className="mt-2 text-center text-sm not-italic text-muted">
            University of Cincinnati, 2220 Victory Pkwy, Cincinnati, OH 45206, Room 411.
          </address>
        </Container>
      </section>

      {/* Current sponsors */}
      <section className="pb-24 sm:pb-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="Our partners"
            title="Sponsors who make this possible."
            align="center"
          />
          <Reveal delay={100}>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {sponsors.map((sponsor) => (
                <div key={sponsor.name} className="relative h-28 overflow-hidden bg-white">
                  <Image
                    src={withBasePath(sponsor.logo)}
                    alt={sponsor.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className={`object-contain p-5 ${sponsor.enlarge ? "scale-[2.5]" : ""}`}
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABand
        title="Let's talk about a partnership."
        body="Tell us what you want out of it and we will build the package around that."
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{
          href: site.sponsorshipPacket,
          label: "Download the packet",
          download: true,
        }}
      />
    </>
  );
}
