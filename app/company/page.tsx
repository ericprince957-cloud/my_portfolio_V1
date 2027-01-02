import type { Metadata } from "next";
import { ArrowDownToLine, Code2, Handshake, Lightbulb, ShieldCheck, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  alternates: { canonical: "/company" },
  title: "Company Overview",
  description: "Learn about Vector Codes Nigeria, a software engineering and digital business solutions company serving businesses, institutions and strategic partners.",
};

const values = [
  { icon: Target, title: "Problem before technology", text: "We begin by understanding the challenge, intended users and business outcome before recommending a technical solution." },
  { icon: ShieldCheck, title: "Responsible engineering", text: "We value thoughtful implementation, appropriate security, clear scope and dependable handover." },
  { icon: Handshake, title: "Clear collaboration", text: "We work closely with clients and partners through discovery, planning, delivery and agreed support." },
  { icon: Lightbulb, title: "Practical innovation", text: "We focus on technology that is useful, understandable and relevant to the people who rely on it." },
];

const audiences = [
  "Startups and emerging businesses",
  "Small and medium-sized enterprises",
  "Corporate organisations",
  "Educational and public-sector institutions",
  "Entrepreneurs and independent professionals",
  "Investors and strategic technology partners",
];

const capabilities = [
  { title: "Software engineering", text: "Custom software, web applications, business management systems, CRM platforms and administrative dashboards." },
  { title: "Web and digital solutions", text: "Corporate websites, e-commerce platforms, landing pages and digital product experiences." },
  { title: "Business systems and automation", text: "Booking, ordering, registration, customer enquiry and workflow systems that help organise operations." },
  { title: "Technology infrastructure and support", text: "Backend and database integration, APIs, deployment, maintenance and technical support." },
];

export default function CompanyPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 md:py-24">
          <span className="inline-block rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-[11px] font-medium tracking-[0.22em] text-gold uppercase">Company overview</span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Software engineering.<br /><span className="text-gold">Digital solutions with purpose.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-subtle">
            Vector Codes is a software engineering and digital business solutions company focused on helping businesses, institutions and organisations solve problems, improve operations and create better digital experiences.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-subtle">
            We work across websites, custom software, web applications, business systems and digital platforms. Our approach is straightforward: understand the need, define the right scope and deliver technology that serves a practical purpose.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/company-profile.pdf" download className="gold-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"><ArrowDownToLine size={16} /> Download company profile</a>
            <a href="/capability-statement.pdf" download className="ghost-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"><ArrowDownToLine size={16} /> Download capability statement</a>
            <a href="/presentation" className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-sm font-semibold text-gold transition hover:bg-gold/10"><ArrowDownToLine size={16} /> View corporate presentation</a>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card rounded-xl p-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Our vision</p>
              <p className="mt-4 text-xl leading-relaxed text-white">To become a globally recognised technology company delivering innovative software and digital solutions that transform how businesses and organisations operate.</p>
            </div>
            <div className="card rounded-xl p-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Our mission</p>
              <p className="mt-4 text-xl leading-relaxed text-white">To make useful technology accessible through quality software engineering, practical digital innovation and solutions designed around the real needs of our clients.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <SectionHeading badge="Our capabilities" title="What we do" description="Our capabilities span software, digital experiences and operational systems. Each engagement is scoped around the client's actual requirements." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {capabilities.map((item) => (
              <Reveal key={item.title}>
                <article className="card h-full rounded-xl p-7">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-gold/5 text-gold"><Code2 size={19} /></div>
                  <h2 className="mt-4 text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-subtle">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <SectionHeading badge="Who we work with" title="A technology partner across sectors" description="We welcome conversations with organisations at different stages of growth and across different sectors." />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience) => <div key={audience} className="card rounded-lg p-5 text-sm text-white">{audience}</div>)}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <SectionHeading badge="How we work" title="A clear path from challenge to solution" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01", "Discovery", "Understand goals, users and constraints."],
              ["02", "Planning", "Agree scope, budget and timeline."],
              ["03", "Engineering", "Design, build, integrate and test."],
              ["04", "Deployment", "Launch and hand over the solution."],
              ["05", "Support", "Provide agreed maintenance and improvements."],
            ].map(([number, title, text]) => (
              <div key={number} className="card rounded-xl p-5">
                <p className="text-sm font-bold text-gold">{number}</p>
                <h3 className="mt-3 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20">
          <SectionHeading badge="Core values" title="What guides our work" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <Reveal key={value.title}>
                <article className="card rounded-xl p-7">
                  <value.icon size={21} className="text-gold" />
                  <h3 className="mt-4 text-base font-bold text-white">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-subtle">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeading badge="Founder" title="Founder-led with a long-term technology vision" />
        <Reveal>
          <div className="card mx-auto mt-10 max-w-2xl rounded-2xl p-8 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://avatars.githubusercontent.com/u/237650729?v=4" alt="Prince Eric — Founder of Vector Codes" width={160} height={160} loading="lazy" className="mx-auto h-24 w-24 rounded-full border border-gold/40 object-cover" />
            <h3 className="mt-5 text-xl font-bold text-white">Prince Eric</h3>
            <p className="mt-1 text-sm text-gold">Founder, Vector Codes</p>
            <p className="mt-4 text-sm leading-relaxed text-subtle">Leading Vector Codes with a focus on practical software engineering, client collaboration and technology products shaped around real business and institutional needs.</p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-8 text-center sm:px-6">
          <p className="text-xs leading-relaxed text-subtle">Vector Codes is currently operated as a business brand. Its parent legal entity has not yet been incorporated. This website does not claim corporate registration, certifications, investment backing or formal partnerships that have not been verified.</p>
        </div>
      </section>
      <CTASection title="Have a challenge worth solving?" description="Tell us what your organisation needs to improve or build. We will help shape a practical scope and a clear next step." ctaLabel="Discuss a Project" />
    </>
  );
}
