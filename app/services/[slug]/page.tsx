import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { services } from "@/data/services";
import CTASection from "@/components/CTASection";

const BASE = "https://www.vectorcodes.com.ng";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService(params.slug);
  if (!service) return { title: "Service Not Found" };

  const title = `${service.title} in Nigeria | Vector Codes`;
  const description = `${service.short} Vector Codes delivers ${service.title.toLowerCase()} for businesses and organisations in Nigeria, Africa and international markets.`;

  return {
    title,
    description: description.slice(0, 160),
    alternates: { canonical: `${BASE}/services/${service.slug}` },
    openGraph: {
      type: "website",
      url: `${BASE}/services/${service.slug}`,
      title,
      description: description.slice(0, 160),
      siteName: "Vector Codes",
      locale: "en_NG",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: description.slice(0, 160),
    },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = getService(params.slug);
  if (!service) notFound();

  const description = `${service.title} for businesses and organisations in Nigeria, Africa and international markets. ${service.description}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description,
    provider: {
      "@type": "Organization",
      name: "Vector Codes",
      url: BASE,
      email: "vectorcodes15@gmail.com",
    },
    areaServed: [
      { "@type": "Country", name: "Nigeria" },
      { "@type": "Place", name: "Africa" },
      { "@type": "Place", name: "International remote clients" },
    ],
    url: `${BASE}/services/${service.slug}`,
  };
  const faqs = [
    {
      question: `What does ${service.title.toLowerCase()} from Vector Codes include?`,
      answer: service.description,
    },
    {
      question: "Can Vector Codes work with clients outside Nigeria?",
      answer:
        "Yes. Vector Codes is based in Nigeria and can discuss suitable projects with businesses and organisations internationally through remote discovery, planning, development and handover.",
    },
    {
      question: "How do I get a quote?",
      answer:
        "Share your goals, required features, preferred timeline and any existing systems. Vector Codes will review the requirements and provide a project scope and quote for agreement before work begins.",
    },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const whatsappText = encodeURIComponent(
    `Hello Vector Codes, I would like to discuss ${service.title}. Please let me know the next steps for sharing my project requirements.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-subtle hover:text-gold">
            <ArrowLeft size={15} /> All services
          </Link>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {service.pillar} · Vector Codes
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-white md:text-6xl">
            {service.title} <span className="text-gold">in Nigeria</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-subtle md:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/2347084547988?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              <MessageCircle size={16} /> Discuss your project
            </a>
            <Link href="/contact" className="ghost-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
              Request a proposal <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-bold text-white md:text-3xl">A solution shaped around your requirements</h2>
          <p className="mt-4 text-sm leading-relaxed text-subtle">
            We start by understanding your organisation, users and current process. We then agree the scope, deliverables, timeline and budget before development begins.
          </p>
          <h2 className="mt-10 text-xl font-bold text-white">Problems this service can help solve</h2>
          <ul className="mt-4 space-y-3">
            {service.problems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-subtle">
                <Check size={16} className="mt-0.5 shrink-0 text-gold" /> {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-xl font-bold text-white">Who this service is for</h2>
          <p className="mt-3 text-sm leading-relaxed text-subtle">{service.who}</p>
        </div>

        <aside className="space-y-5">
          <div className="card rounded-xl p-6">
            <h2 className="text-lg font-bold text-white">What we can deliver</h2>
            <ul className="mt-4 space-y-3">
              {service.features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-subtle">
                  <Check size={15} className="mt-0.5 shrink-0 text-gold" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card rounded-xl p-6">
            <h2 className="text-lg font-bold text-white">Project deliverables</h2>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-subtle">
                  <Check size={15} className="mt-0.5 shrink-0 text-gold" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20">
          <h2 className="text-2xl font-bold text-white">Frequently asked questions</h2>
          <div className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <article key={faq.question} className="border-b border-line pb-5">
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-white">Planning a project?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-subtle">
          Tell us what your organisation needs. We can review the requirements and prepare a clear scope, timeline and proposal.
        </p>
        <Link href="/contact" className="gold-btn mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
          Start a project <ArrowRight size={15} />
        </Link>
      </section>
      <CTASection />
    </>
  );
}
