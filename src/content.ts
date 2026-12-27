import type { IconName } from "@/components/icon";

// Everything you need to personalise is in this file.
// Replace every [bracketed] value. Put images in /public and refer to them as "/file.webp".

export const site = {
  name: "Joel Varghese",
  firstName: "Joel",
  email: "you@example.com",
  title: "Joel Varghese | Websites, automations and AI",
  description: "I build websites, automations and AI workflows for local businesses.",
  // A cut-out photo with a transparent background looks best, about 900 x 1490 px.
  photo: "/me.svg",
  social: [
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/" },
    { label: "X", icon: "x", href: "https://x.com/" },
  ] satisfies { label: string; icon: IconName; href: string }[],
};

export const nav = [
  { label: "What I build", href: "#doors" },
  { label: "Work", href: "#work" },
  { label: "Resources", href: "#resources" },
  { label: "About", href: "#about" },
];

export const doors: { icon: IconName; title: string; body: string; example: string }[] = [
  {
    icon: "browser",
    title: "A website that takes the enquiry",
    body: "Fast on a phone, clear about what you sell, and built so a visitor can book, order or ask without calling you.",
    example: "11:40 PM  Someone books a Saturday slot from the site.",
  },
  {
    icon: "pin",
    title: "Found on Google and Maps",
    body: "Your Google Business Profile, your service pages and the plain technical work that puts you in front of people searching nearby.",
    example: "6:15 AM  \"Salon near me\" shows your hours, photos and a book button.",
  },
  {
    icon: "chat",
    title: "Instant replies to every enquiry",
    body: "A missed call, a form or a WhatsApp message gets an answer in under a minute, with your prices and your next free slot.",
    example: "9:52 PM  Missed call. A WhatsApp reply goes out in 40 seconds.",
  },
  {
    icon: "calendar",
    title: "Bookings without the phone",
    body: "Customers pick a time, get a confirmation and a reminder. Your calendar fills while your hands are busy.",
    example: "1:05 AM  Reminder sent for the 10 AM appointment.",
  },
  {
    icon: "flow",
    title: "One place for every customer",
    body: "A CRM connected to your site, forms and messages, kept small enough that your own staff can run it.",
    example: "8:30 PM  A new lead lands with its source and what was asked.",
  },
  {
    icon: "review",
    title: "Follow-ups and reviews",
    body: "A thank-you after the visit, a review request two days later, a nudge when it is time to come back.",
    example: "7:00 PM  Review request goes to today’s customers.",
  },
  {
    icon: "posts",
    title: "Social posts on a schedule",
    body: "Offers, new work and festival posts go out on time across your pages, from one place.",
    example: "8:00 AM Sunday  The week’s offer is posted on all pages.",
  },
  {
    icon: "spark",
    title: "AI workflows built for your shop",
    body: "The repeated job only your business has: quotes, stock sheets, order summaries. I turn it into a workflow that runs itself.",
    example: "11:59 PM  Today’s orders are totalled and sent to your phone.",
  },
];

export const workIntro = "[One or two lines about the projects below: who they were for and what you did on each one.]";

export const work: {
  theme: "gold" | "cafe" | "indigo" | "red" | "purple";
  icon: IconName;
  kind: string;
  title: string;
  body: string;
  points: string[];
  link?: { label: string; href: string };
}[] = [
  { theme: "gold", icon: "browser", kind: "[Type of client]", title: "[Project One in a short headline]" },
  { theme: "cafe", icon: "calendar", kind: "[Type of client]", title: "[Project Two in a short headline]" },
  { theme: "indigo", icon: "flow", kind: "[Type of client]", title: "[Project Three in a short headline]" },
  { theme: "red", icon: "posts", kind: "[Type of client]", title: "[Project Four in a short headline]" },
  { theme: "purple", icon: "spark", kind: "[Your own product]", title: "[Project Five in a short headline]" },
].map((p) => ({
  ...(p as { theme: "gold"; icon: IconName; kind: string; title: string }),
  body: "[What it does, who uses it and what changed for them. Two or three plain sentences fit well here.]",
  points: ["[A feature]", "[A tool you used]", "[A result]"],
}));

export const brandsIntro = {
  lead: "[X] years,",
  accent: "[Y] names.",
  body: "[A short summary of your experience: what you did before, and what you do now.]",
};

// One plate each in the 3D stack. `logo` is optional: without it the first letter is shown.
export const brands: { name: string; group: string; role: string; what: string; color: string; logo?: string }[] = [
  "#1c160a", "#a3141c", "#4f858b", "#0f4fe0", "#a5e765", "#2bb38d", "#4f40c9", "#2a86e8",
  "#17553a", "#141414", "#d92b2b", "#16a05a", "#f0c419", "#3f6fb5", "#1b1b1b",
].map((color, i) => ({
  name: `[Name ${i + 1}]`,
  group: i < 3 ? "Client" : i < 8 ? "My brand" : "Team I worked in",
  role: "[Your role · years]",
  what: "[One or two sentences on what you did for them.]",
  color,
}));

export const orbitText = "LOCK UP · STAY OPEN · ";

export const about = {
  stats: [
    { value: 10, unit: "[unit]", label: "[a number that matters]" },
    { value: 20, unit: "[unit]", label: "[a second number]" },
    { value: 30, unit: "[unit]", label: "[a third number]" },
  ],
  bio: [
    "I am Joel. [Start with what you did before and where: the companies, the role and what you were responsible for. Two or three sentences read well at this size.]",
    "[Then what you do now, the tools you use every day, and why working with you directly is better than working with a team.]",
    "[End with who you want to work with, and the one problem you want to solve for them.]",
  ],
  beliefs: [
    { title: "Shipped beats perfect.", body: "A site that is live and learning does more for you than a polished plan." },
    { title: "Systems, not tasks.", body: "The website is one piece. I design the chain around it: search, reply, booking, follow-up." },
    { title: "You own it.", body: "Your domain, your data, your accounts. If we stop working together, everything stays with you." },
  ],
  facts: [
    { label: "Based in", value: "[City, time zone]" },
    { label: "Working with", value: "[Your audience]" },
    { label: "Studio", value: "[Studio or company]" },
    { label: "Building in public", value: "[@handle]" },
  ],
};

export const resourcesIntro = "[What visitors get here: guides, templates, write-ups or open-source projects.]";

// Add an `href` to make a card clickable.
export const resources: { key: string; time: string; title: string; href?: string }[] = Array.from(
  { length: 14 },
  (_, i) => ({ key: "[TAG]", time: "[time]", title: `[Title of resource ${i + 1}]` }),
);

export const contact = {
  runs: ["a physio clinic", "an HVAC company", "a hair salon", "a dental office", "an auto repair shop", "a med spa"],
  wants: ["a new website", "automating my follow-ups", "a booking workflow", "connecting my CRM", "putting AI to work", "my social posts"],
  claim: "[X] years of building for names like these.",
  claimAccent: "Now I want to build for your shop.",
  names: ["[Client 1]", "[Client 2]", "[Client 3]", "[Client 4]", "[Client 5]"],
  steps: [
    { title: "We talk for 20 minutes", body: "You tell me how enquiries reach you today and where they get lost. No slides." },
    { title: "I map your week", body: "I mark the hours you are shut and what should keep working in them. You get a short written plan with a fixed price." },
    { title: "I build it myself", body: "Website first, then the automations around it. I do the work. Nothing is handed to a team of developers." },
    { title: "You lock up", body: "The system answers, books and follows up. I stay on to fix and improve it." },
  ],
};
