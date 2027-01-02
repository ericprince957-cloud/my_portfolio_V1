import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { ExternalLink, Github, ArrowLeft, Check } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project Not Found" };
  const title = project.name + " — " + project.type + " Case Study";
  const description = project.caseStudy?.overview ?? project.description;
  const canonical = "/projects/" + project.slug;
  return {
    title,
    description,
    alternates: { canonical },
    keywords: [
      project.name,
      project.industry,
      project.type,
      "software development Nigeria",
      "Vector Codes Nigeria",
      ...project.tech,
    ],
    openGraph: {
      type: "article",
      title,
      description,
      url: "https://www.vectorcodes.com.ng" + canonical,
      siteName: "Vector Codes Nigeria",
    },
    robots: project.caseStudy && project.productStatus !== "paused" && !["vector-codes-growth", "vectorvault"].includes(project.slug) ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const study = project.caseStudy;
  const isStandardClientStudy = Boolean(study?.whatBuilt?.length && study.heroOutcome);
  const statusLabel = project.deliveryStatus === "in-progress" ? "Delivery in progress" : project.productStatus === "paused" ? "Paused" : project.productStatus === "pilot" ? "Pilot" : null;
  const caseStudyJsonLd = study ? {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.name + " — " + project.type,
    "description": study.overview,
    "url": "https://www.vectorcodes.com.ng/projects/" + project.slug,
    "creator": {
      "@type": "Organization",
      "name": "Vector Codes Nigeria",
      "url": "https://www.vectorcodes.com.ng/"
    },
    "about": [project.industry, project.type],
    "keywords": [project.name, project.industry, project.type, ...project.tech].join(", ")
  } : null;

  return (
    <>
      {caseStudyJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
        />
      )}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs text-subtle transition-colors hover:text-gold">
            <ArrowLeft size={13} /> Back to Projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              {project.name} — {project.type}
            </h1>
          </div>
          {isStandardClientStudy ? (
            <>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-subtle">{study?.heroOutcome}</p>
              <p className="mt-2 text-xs text-subtle">{project.industry} · {project.category}{statusLabel ? " · " + statusLabel : ""}</p>
            </>
          ) : (
            <>
              <p className="mt-2 text-sm text-gold">{project.type}</p>
              <p className="mt-1 text-xs text-subtle">
                {project.industry} · {project.category}{statusLabel ? " · " + statusLabel : ""}
              </p>
            </>
          )}

          {!isStandardClientStudy && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-md border border-line bg-card px-2.5 py-1 text-xs text-subtle">
                  {t}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                View Live Website <ExternalLink size={15} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Github size={15} /> View Repository
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20">
        {study ? (
          isStandardClientStudy ? (
            <div className="space-y-12">
              <section>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">The Problem</h2>
                <p className="mt-3 text-base leading-relaxed text-subtle">{study.problem}</p>
              </section>

              <section>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">What We Built</h2>
                <ul className="mt-4 space-y-3">
                  {study.whatBuilt?.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-subtle">
                      <Check size={17} className="mt-1 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card rounded-xl p-6">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">The Result</h2>
                <p className="mt-3 text-base leading-relaxed text-white">{study.result}</p>
              </section>

              <section>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Stack &amp; Timeline</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tag) => (
                    <span key={tag} className="rounded-md border border-line bg-card px-2.5 py-1 text-xs text-subtle">{tag}</span>
                  ))}
                  {study.duration && (
                    <span className="rounded-md border border-line bg-card px-2.5 py-1 text-xs text-subtle">{study.duration}</span>
                  )}
                  {study.location && (
                    <span className="rounded-md border border-line bg-card px-2.5 py-1 text-xs text-subtle">{study.location}</span>
                  )}
                  {/* TODO: timeline */}
                </div>
              </section>

              {study.clientQuote?.quote && (
                <section>
                  <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Client Quote</h2>
                  <blockquote className="card mt-4 rounded-xl border-l-2 border-gold p-6">
                    <p className="text-base italic leading-relaxed text-white">“{study.clientQuote.quote}”</p>
                    <footer className="mt-4 text-xs text-subtle">
                      — {study.clientQuote.author}
                      {study.clientQuote.role ? ", " + study.clientQuote.role : ""}
                      {study.clientQuote.source ? " · " + study.clientQuote.source : ""}
                    </footer>
                  </blockquote>
                </section>
              )}

              <div className="card rounded-xl p-8 text-center">
                <h2 className="text-xl font-bold text-white">
                  Have a similar project? Get a free digital audit on WhatsApp →
                </h2>
                <a
                  href="https://wa.me/2347084547988"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-btn mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
                >
                  Get a Free Digital Audit
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              <div>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Project Overview</h2>
                <p className="mt-3 text-base leading-relaxed text-subtle">{study.overview}</p>
              </div>
              <div>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">The Problem</h2>
                <p className="mt-3 text-base leading-relaxed text-subtle">{study.problem}</p>
              </div>
              <div>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">The Solution</h2>
                <p className="mt-3 text-base leading-relaxed text-subtle">{study.solution}</p>
              </div>
              <div>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Development Process</h2>
                <p className="mt-3 text-base leading-relaxed text-subtle">{study.process}</p>
              </div>
              {study.result && (
                <div className="card rounded-xl p-6">
                  <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Final Result</h2>
                  <p className="mt-3 flex items-start gap-2 text-base leading-relaxed text-white">
                    <Check size={18} className="mt-1 shrink-0 text-gold" /> {study.result}
                  </p>
                </div>
              )}
            </div>
          )
        ) : (
          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Project Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-subtle">{project.description}</p>
            <p className="mt-6 text-sm text-subtle">
              A detailed case study for this project is not yet available.{" "}
              {project.category === "In Development"
                ? "It is currently in active development."
                : "Contact us to learn more about it."}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
