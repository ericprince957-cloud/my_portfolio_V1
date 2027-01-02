import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.07),transparent_62%)]" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="fade-up text-center lg:text-left">
            <span className="inline-block rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-[11px] font-medium tracking-[0.22em] text-gold uppercase">
              Software Engineering &amp; Digital Business Solutions
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              Building digital systems that <span className="text-gold">move organisations forward.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-subtle lg:mx-0">
              Vector Codes designs and develops business websites, custom software, web applications and operational systems that help businesses and institutions solve real problems, serve customers and improve how they work.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-subtle lg:mx-0">
              From a focused digital presence to a purpose-built business platform, we start with the challenge and shape the right solution around it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link href="/services" className="gold-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
                Explore Our Capabilities <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="ghost-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
                Discuss a Project
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] font-medium tracking-wide text-subtle lg:justify-start">
              <span>SOFTWARE ENGINEERING</span><span>BUSINESS SYSTEMS</span><span>DIGITAL PLATFORMS</span>
            </div>
          </div>
          <div className="fade-up delay-2 grid grid-cols-2 gap-3 sm:gap-4" aria-label="Examples of digital solutions: business website, management dashboard and online marketplace">
            <div className="card rounded-xl p-4 sm:p-5">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">01 / Presence</span>
              <div className="mt-5 rounded-lg border border-line bg-surface p-3">
                <div className="flex items-center justify-between"><span className="hero-mockup-line h-2 w-14 rounded" /><span className="h-2 w-8 rounded bg-gold/50" /></div>
                <div className="hero-mockup-panel mt-5 h-12 rounded" />
                <div className="hero-mockup-line mt-3 h-2 w-3/4 rounded" />
                <div className="hero-mockup-line mt-2 h-2 w-1/2 rounded" />
              </div>
              <p className="mt-3 text-xs font-medium text-white">Websites &amp; digital experiences</p>
            </div>
            <div className="card mt-8 rounded-xl p-4 sm:p-5">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">02 / Operations</span>
              <div className="mt-5 rounded-lg border border-line bg-surface p-3">
                <div className="grid grid-cols-3 gap-2"><div className="h-8 rounded bg-gold/15" /><div className="hero-mockup-panel h-8 rounded" /><div className="h-8 rounded hero-mockup-panel" /></div>
                <div className="mt-3 space-y-2"><div className="h-2 rounded hero-mockup-line" /><div className="h-2 w-4/5 rounded hero-mockup-line" /><div className="h-2 w-3/5 rounded hero-mockup-line" /></div>
              </div>
              <p className="mt-3 text-xs font-medium text-white">Dashboards &amp; business systems</p>
            </div>
            <div className="card col-span-2 rounded-xl p-4 sm:p-5">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">03 / Platforms</span>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[0,1,2].map((item) => <div key={item} className="rounded-lg border border-line bg-surface p-3"><div className="hero-mockup-panel h-9 rounded" /><div className="hero-mockup-line mt-2 h-2 rounded" /><div className="mt-2 h-2 w-2/3 rounded bg-gold/30" /></div>)}
              </div>
              <p className="mt-3 text-xs font-medium text-white">Custom software &amp; digital platforms</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
