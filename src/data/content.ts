/**
 * Assorted page content: stats, sponsor tiers, FAQ, roadmap.
 */

/* ---------- headline stats ---------- */
export const stats = [
  { value: 25, suffix: "+", label: "Active members", sub: "Building toward high-powered flight" },
  { value: 30, suffix: "+", label: "L1 certifications", sub: "Level 1 high-power certified members" },
  { value: 100, suffix: " km", label: "Kármán line goal", sub: "Long-term club mission" },
  { value: 10116, suffix: " ft", label: "Altitude record", sub: "Double or Nothing, Spring 2026" },
];

/* ---------- three-audience routing (MIT pattern) ---------- */
export const audiences = [
  {
    kicker: "For students",
    title: "Join the team",
    body: "No experience required. Come to a meeting, pick a subteam, and start building. Members get certified, fly hardware, and graduate with something real on their résumé.",
    href: "/join",
    cta: "How to join",
  },
  {
    kicker: "For companies",
    title: "Sponsor a build",
    body: "Your support pays for motors, composites and avionics. Every tier includes social media and website recognition; contributions over $1,000 also include resume book access and a rocket logo.",
    href: "/sponsors",
    cta: "Sponsorship options",
  },
  {
    kicker: "For everyone else",
    title: "Follow along",
    body: "Alumni, faculty, parents and rocketry people — watch what we launch next. We post build progress, flight footage and results after every campaign.",
    href: "/contact",
    cta: "Get in touch",
  },
];

/* ---------- roadmap to the Kármán line ---------- */
export const roadmap = {
  next: {
    phase: "Next launch · April 2027",
    title: "Double or Nothing II",
    status: "Active",
    body: "The next two-stage vehicle is planned to reach 30,000 ft.",
    marker: "30,000 ft",
  },
  branches: [
    {
      title: "Single-stage flight",
      status: "Planned",
      body: "A single-stage vehicle targeting Mach 4+ during the 2027–2029 program.",
      marker: "Mach 4+",
    },
    {
      title: "Two-stage high-altitude flight",
      status: "Planned",
      body: "A two-stage vehicle targeting 80,000–120,000 ft during the 2027–2029 program.",
      marker: "80,000–120,000 ft",
    },
  ],
  goal: {
    phase: "Long-term goal · 2030",
    title: "Spaceshot",
    status: "Goal",
    body: "Reach 330,000 ft and the Kármán line.",
    marker: "330,000 ft",
  },
};

/* ---------- what members actually do ---------- */
export const memberValue = [
  {
    title: "Get certified",
    body: "Members work toward NAR/Tripoli Level 1 and Level 2 high-power certifications. The club has earned more than 30 Level 1 certifications.",
  },
  {
    title: "Own real hardware",
    body: "You will design a part, machine or print it, watch it fly, and find out whether you were right. That loop is the whole point.",
  },
  {
    title: "Learn the tools",
    body: "SolidWorks, OpenRocket, RASAero, KiCad, MATLAB, embedded C — the same stack aerospace employers screen for.",
  },
  {
    title: "Ship on a deadline",
    body: "Launch windows do not move. Working to a hard flight date teaches scheduling and integration in a way coursework cannot.",
  },
];

/* ---------- sponsorship tiers ---------- */
export const sponsorTiers = ["Over $500", "Over $1000", "Over $3000"] as const;

export const sponsorBenefits = [
  { label: "Social Media Highlight", fromTier: 0, color: "bg-uc" },
  { label: "Logo on Website", fromTier: 0, color: "bg-uc" },
  { label: "Resume book access", fromTier: 1, color: "bg-amber-400" },
  { label: "Logo on Rocket", fromTier: 1, color: "bg-amber-400" },
  { label: "Merchandise", fromTier: 1, color: "bg-amber-400" },
  { label: "Scale Model of Rocket", fromTier: 1, color: "bg-amber-400" },
  { label: "Invite to Launch Day", fromTier: 2, color: "bg-white" },
  { label: "CDR and PDR Access", fromTier: 2, color: "bg-white" },
] as const;

/* ---------- PLACEHOLDER: join FAQ ---------- */
export const faq = [
  {
    q: "Do I need experience with rockets?",
    a: "No. Most members join with none. If you can show up consistently and ask questions, we will teach you the rest — that is what the subteam structure is for.",
  },
  {
    q: "Do I have to be an engineering major?",
    a: "No. Aerospace and mechanical students fit Structures, while CS and electrical students fit Avionics. Anyone who is curious and willing to learn can contribute.",
  },
  {
    q: "How much time does it take?",
    a: "Plan on a weekly general meeting plus subteam work. It scales with how involved you want to be — some members put in a couple of hours a week, others basically live in the shop before a launch.",
  },
  {
    q: "Is there a cost to join?",
    a: "Check CampusLink for current dues. Certification attempts have motor costs, but the club covers most build materials through sponsorship and university funding.",
  },
  {
    q: "What is an L1 or L2 certification?",
    a: "They are high-power rocketry certifications issued by the National Association of Rocketry and Tripoli. L1 lets you buy and fly H and I class motors, L2 covers J through L. You earn them by successfully flying and recovering a qualifying rocket.",
  },
  {
    q: "When can I join?",
    a: "Any time. The easiest entry points are the start of fall and spring semesters, but we onboard new members year-round — reach out and we will point you at whatever is being built right now.",
  },
];

/* ---------- how to join, step by step ---------- */
export const joinSteps = [
  {
    n: "01",
    title: "Come to a meeting",
    body: "Show up to a general meeting. Nothing to prepare, nothing to bring. Find the current time and location on CampusLink.",
  },
  {
    n: "02",
    title: "Join on CampusLink",
    body: "Register through UC's CampusLink so you land on the roster and the mailing list.",
  },
  {
    n: "03",
    title: "Pick a subteam",
    body: "Choose Structures or Avionics. Both teams work closely together to design, build and fly the rocket.",
  },
  {
    n: "04",
    title: "Start building",
    body: "You will be handed real work on an active vehicle almost immediately. Then you come to launch day and watch it fly.",
  },
];
