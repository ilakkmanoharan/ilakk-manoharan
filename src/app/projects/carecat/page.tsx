import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "CareCat — A companion that moves with you";
const description = "Meet CareCat, a walking AI companion in development by Bubbles & Cafe Inc. for older adults, families and care settings. Explore our product vision and the latest verified software development progress.";
const url = "https://ilakk-manoharan.vercel.app/projects/carecat";
const paper = "/carecat/CareCat_WhitePaper.pdf";

export const metadata: Metadata = {
  title: "CareCat | A companion that moves with you",
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [{ url: "/carecat/carecat-walk-concept.jpg", width: 1536, height: 1024, alt: "CareCat Walk product concept" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/carecat/carecat-walk-concept.jpg"] },
};

const experiences = [
  {
    title: "A friendly presence",
    text: "An expressive face, gentle sounds and natural conversation are designed to bring warmth to everyday moments, from a morning greeting to an evening story.",
    icon: "heart",
  },
  {
    title: "Company on the move",
    text: "Four articulated legs, soft paw pads and planned indoor following let CareCat be more than a device on a shelf. Movement will be deliberately gentle and user-controlled.",
    icon: "paw",
  },
  {
    title: "Closer to your people",
    text: "Planned hands-free Bluetooth calling and voice reminders make it easier to stay connected with loved ones and maintain familiar routines.",
    icon: "phone",
  },
] as const;

const audiences = [
  { title: "Older adults", text: "A friendly, approachable companion for everyday life at home." },
  { title: "Families", text: "A new way to help loved ones stay connected, with their permission and control." },
  { title: "Senior living & care teams", text: "An additional, non-clinical option for resident engagement and supervised activities." },
];

function FeatureIcon({ icon }: { icon: (typeof experiences)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon === "heart" ? <path d="M16 27S4 19.5 4 11.5C4 4.5 13 3 16 9c3-6 12-4.5 12 2.5C28 19.5 16 27 16 27Z" /> : icon === "paw" ? <><ellipse cx="8" cy="11" rx="3" ry="4" transform="rotate(-20 8 11)" /><ellipse cx="15" cy="7" rx="3" ry="4" /><ellipse cx="23" cy="11" rx="3" ry="4" transform="rotate(20 23 11)" /><path d="M7 23c0-4 6-9 9-9s9 5 9 9-5 5-9 3c-4 2-9 1-9-3Z" /></> : <path d="M11 4 6.5 6.5C2 9 7 18 11 22s13 9 15.5 4.5L29 22l-7-5-3 3c-3-1-6-4-7-7l3-3-4-6Z" />}
    </svg>
  );
}

export default function CareCatPage() {
  return (
    <article className="bg-[#fcf9f5] text-[#253b38]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-5 text-sm">
          <Link href="/projects" className="font-medium text-[#41645e] hover:underline">← All projects</Link>
          <nav aria-label="CareCat" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#experience" className="hover:underline">Experience</a>
            <a href="#technology" className="hover:underline">Technology</a>
            <a href="#progress" className="hover:underline">Progress</a>
            <a href={paper} className="font-semibold hover:underline">White paper</a>
          </nav>
        </div>

        <section className="grid items-center gap-10 border-b border-[#d8ddd3] py-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-[#41645e]">CareCat · Physical AI companion</p>
            <h1 className="font-heading text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl xl:text-7xl">A companion that moves with you.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#485e57] sm:text-xl">A friendly robotic cat designed to walk alongside you, share a conversation, and make it easier to stay close to the people you love.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-[#254d43] px-6 py-3.5 font-semibold text-white transition hover:bg-[#16392f]">Connect with us</Link>
              <a href={paper} className="rounded-full border border-[#54776c] px-6 py-3.5 font-semibold hover:bg-[#e8eee7]">Read the white paper ↗</a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#52675f]">In development by Bubbles &amp; Cafe Inc. · CareCat Walk v1.3 simulation milestone · Built for companionship, not clinical care.</p>
          </div>
          <figure className="m-0">
            <div className="overflow-hidden rounded-[2rem] bg-[#e6d1c1] shadow-[0_24px_60px_#34291919]">
              <Image src="/carecat/carecat-walk-concept.jpg" alt="CareCat Walk design concept: cream-colored robotic cat with four articulated legs, rounded paws, and an expressive illuminated face" width={1536} height={1024} className="h-auto w-full" sizes="(min-width: 1024px) 55vw, 95vw" priority />
            </div>
            <figcaption className="mt-3 text-right text-xs text-[#52675f]">CareCat Walk industrial design concept — not a photograph of a manufactured robot.</figcaption>
          </figure>
        </section>

        <section id="experience" className="scroll-mt-20 py-16 sm:py-24">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:gap-16">
            <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">More than a voice. A little companion.</h2>
            <div className="space-y-3 text-lg leading-relaxed text-[#485e57]">
              <p>Our mission is to make everyday connection feel more natural, especially for older adults and people who spend time alone. The WHO estimates that roughly one in six people globally experience loneliness. <a className="text-sm font-semibold underline underline-offset-4" href="https://www.who.int/news-room/questions-and-answers/item/social-connection" target="_blank" rel="noreferrer">WHO, 2025 ↗</a></p>
              <p>CareCat is designed to complement human relationships — never replace them.</p>
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {experiences.map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#d9ded5] bg-white/70 p-7">
                <span className="inline-flex rounded-2xl bg-[#e3eee6] p-3 text-[#2d6757]"><FeatureIcon icon={item.icon} /></span>
                <h3 className="mt-6 font-heading text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-[#485e57]">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-[#e5ede5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="max-w-2xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">Designed around real lives.</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {audiences.map((a) => (
              <div key={a.title} className="border-t border-[#9fb9ac] pt-5">
                <h3 className="font-heading text-2xl font-semibold">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-[#425c52]">{a.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#425c52]">Privacy and choice are central to the design: permission-based interaction, proposed physical privacy and motion controls, and a preference for local processing. CareCat is not a medical device, emergency service, or substitute for a caregiver.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section id="technology" className="grid scroll-mt-20 gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#41645e]">AI with a purpose</p>
            <h2 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">Intelligence, close to home.</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#485e57]">CareCat's planned NVIDIA Jetson Orin Nano Super platform is intended to help it perceive its surroundings and respond in real time, bringing AI closer to the user rather than relying on the cloud for every interaction.</p>
            <p className="mt-4 leading-relaxed text-[#485e57]">We plan to evaluate NVIDIA Isaac Sim for robot behavior and perception testing before physical deployment, and JetPack and TensorRT for efficient on-device AI. Safety-critical motion control is designed to remain independent of conversational AI.</p>
            <p className="mt-4 text-sm text-[#52675f]">Host-side deployment preparation is documented. Testing on an actual NVIDIA Jetson board and ROS 2 runtime remains ahead. NVIDIA technologies are planned integration targets, not a claim of NVIDIA partnership or endorsement.</p>
          </div>
          <div id="progress" className="scroll-mt-20 rounded-[2rem] bg-[#233d36] p-8 text-[#f9fbf7] sm:p-10">
            <p className="mb-3 text-sm font-semibold text-[#b9d8c6]">Development snapshot · Walk v1.3 · December 30, 2026</p>
            <h3 className="font-heading text-3xl font-semibold">From concept to companion.</h3>
            <p className="mt-4 leading-relaxed text-[#d9e8dd]">CareCat Walk v1.3 demonstrated repeatable slow four-leg movement, turning and obstacle-cutoff responses in selected simulations. The design has advanced toward a physical prototype, with a complete neutral packaging layout and actuator diagnostic preparation.</p>
            <dl className="mt-6 grid grid-cols-2 gap-5 border-y border-white/25 py-6 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              <div className="flex flex-col-reverse justify-end"><dt className="mt-1 text-sm text-[#d9e8dd]">v1.3 final-case simulation steps</dt><dd className="font-heading text-2xl font-semibold tabular-nums sm:text-3xl">226,460</dd></div>
              <div className="flex flex-col-reverse justify-end"><dt className="mt-1 text-sm text-[#d9e8dd]">Python tests passed (51 + 17 + 6)</dt><dd className="font-heading text-2xl font-semibold tabular-nums sm:text-3xl">74</dd></div>
              <div className="flex flex-col-reverse justify-end"><dt className="mt-1 text-sm text-[#d9e8dd]">final v1.3 simulated scenarios passing</dt><dd className="font-heading text-2xl font-semibold tabular-nums sm:text-3xl">8/8</dd></div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-[#d9e8dd]">The eight final cases include six movement trials and two synthetic obstacle cutoffs. All moving trials stopped in stationary stand with at least three supporting paws during active motion. The full development series included 24 experiments and 600,130 steps, including earlier tuning failures. These software results do not establish real-world mobility or safety.</p>
            <div className="mt-6 space-y-5">
              <div><p className="font-semibold">Current stage</p><p className="mt-1 text-sm text-[#d9e8dd]">v1.3 evidence snapshot. Mechanical clearance and conservative actuator reserve remained open at this milestone. Physical construction and powered operation are still pending; no manufactured robot or customer validation is claimed.</p></div>
              <div><p className="font-semibold">Next milestone</p><p className="mt-1 text-sm text-[#d9e8dd]">Resolve design clearance and actuator reserve, qualify samples and independent safety controls, then pursue reviewed fabrication, Jetson-based perception and supervised indoor testing.</p></div>
              <div><p className="font-semibold">Commercial direction</p><p className="mt-1 text-sm text-[#d9e8dd]">Explore home companion hardware and supervised senior-living pilots, with optional connected services. No commercial availability or confirmed pilots yet.</p></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="white-paper" className="mb-16 grid items-center gap-8 rounded-[2rem] border border-[#cad8cb] bg-white/80 p-8 sm:p-12 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold text-[#41645e]">CareCat white paper · Version 1.3 · December 30, 2026</p>
            <h2 id="white-paper" className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Companionship in the age of physical AI.</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-[#485e57]">The opportunity, product vision, commercial pathway, NVIDIA technology fit, and the latest CareCat Walk v1.3 development evidence. Authored by Ilakkuvaselvi (Ilak) Manoharan, founder of Bubbles &amp; Cafe Inc.</p>
          </div>
          <a href={paper} className="inline-flex w-fit rounded-full bg-[#254d43] px-6 py-3.5 font-semibold text-white transition hover:bg-[#16392f]">Download PDF</a>
        </section>
      </div>
      <section className="bg-[#254d43] px-5 py-16 text-center text-white sm:py-20">
        <h2 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">Let's build better company.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#d8e7dd]">We welcome conversations with care organizations, families, robotics partners and early-stage supporters.</p>
        <Link href="/contact" className="mt-7 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-[#254d43] hover:bg-[#e4ede6]">Contact Ilak Manoharan</Link>
        <p className="mt-5 text-sm text-[#d8e7dd]">CareCat is a product in development by Bubbles &amp; Cafe Inc.</p>
      </section>
    </article>
  );
}

