import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Handshake, Target, Globe2, Layers3 } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  alternates: { canonical: "/presentation" },
  title: "Corporate Presentation",
  description: "An introduction to Vector Codes Nigeria, its software engineering capabilities, business solutions and collaboration focus.",
};

const areas = [
  { icon: Code2, title: "Software engineering", text: "Custom software, web applications, business management systems, portals and dashboards." },
  { icon: Globe2, title: "Web and digital solutions", text: "Corporate websites, e-commerce platforms, landing pages and digital product experiences." },
  { icon: Layers3, title: "Business systems", text: "Booking, ordering, registration, customer enquiry and workflow systems." },
  { icon: Handshake, title: "Infrastructure and support", text: "Backend and database integration, APIs, deployment, maintenance and technical support." },
];

export default function PresentationPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
          <span className="inline-block rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-[11px] font-medium tracking-[0.22em] text-gold uppercase">Corporate presentation</span>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Engineering digital solutions. <span className="text-gold">Empowering businesses.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-subtle">
            Vector Codes Nigeria is a software engineering and digital business solutions company focused on helping businesses, institutions and organisations solve problems, improve operations and create better digital experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/company" className="gold-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">Explore company overview <ArrowRight size={16} /></Link>
            <Link href="/contact" className="ghost-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">Discuss a project</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="card rounded-xl p-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Our vision</p>
              <p className="mt-4 text-lg leading-relaxed text-white">To become a globally recognised technology company delivering innovative software and digital solutions that transform how businesses and organisations operate.</p>
            </article>
            <article className="card rounded-xl p-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Our mission</p>
              <p className="mt-4 text-lg leading-relaxed text-white">To make useful technology accessible through quality software engineering, practical digital innovation and solutions designed around the real needs of our clients.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <div className="flex items-center gap-3"><Target className="text-gold" size={20}/><h2 className="text-2xl font-bold text-white">Our capability areas</h2></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {areas.map((item) => <article key={item.title} className="card rounded-xl p-7"><item.icon className="text-gold" size={22}/><h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-subtle">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20">
          <h2 className="text-2xl font-bold text-white">A clear delivery approach</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01", "Discovery", "Understand goals, users and constraints."],
              ["02", "Planning", "Agree requirements, scope, budget and timeline."],
              ["03", "Engineering", "Design, build, integrate and test."],
              ["04", "Deployment", "Launch and complete the agreed handover."],
              ["05", "Support", "Provide agreed maintenance and improvements."],
            ].map(([n, title, text]) => <div key={n} className="card rounded-xl p-5"><p className="text-sm font-bold text-gold">{n}</p><h3 className="mt-3 font-semibold text-white">{title}</h3><p className="mt-2 text-sm text-subtle">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20">
        <h2 className="text-2xl font-bold text-white">Partnerships and collaboration</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-subtle">We welcome project enquiries, institutional collaborations, technology alliances and commercial partnerships aligned with our long-term direction.</p>
        <p className="mt-8 text-sm text-gold">Prince Eric · Founder, Vector Codes</p>
        <p className="mt-3 text-sm text-subtle">https://www.vectorcodes.com.ng · hello@vectorcodes.com.ng</p>
        <p className="mt-8 text-xs text-subtle">Vector Codes is currently operated as a business brand. Its parent legal entity has not yet been incorporated. This presentation does not claim unverified certifications, investment backing or formal partnerships.</p>
      </section>
      <CTASection title="Let's build what's next." description="Start with a conversation about your organisation's needs and the practical solution you want to create." ctaLabel="Discuss a Project" />
    </>
  );
}
