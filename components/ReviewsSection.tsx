"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, Send, ShieldCheck, Star } from "lucide-react";
import { verifiedReview } from "@/data/projects";

type Review = {
  id: string;
  source: "google" | "website" | "manual";
  reviewer_name: string;
  business_name: string | null;
  rating: number | null;
  review_text: string;
  service_name: string | null;
  review_date: string | null;
  reviewer_photo_url: string | null;
  is_featured: boolean;
};

const API_URL = "https://control.vectorcodes.com.ng/api/portfolio-reviews";
const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJf4vyc5fy6ywRo97oSfaOM10";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewLoadError, setReviewLoadError] = useState(false);
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fallbackReview: Review = {
    id: "featured-techlaza-google",
    source: "google",
    reviewer_name: verifiedReview.author,
    business_name: "Techlaza",
    rating: null,
    review_text: verifiedReview.quote,
    service_name: "Website development",
    review_date: null,
    reviewer_photo_url: null,
    is_featured: true,
  };

  const apiFeaturedReview = reviews.find(
    (review) => review.review_text.trim() === verifiedReview.quote.trim()
  );
  const displayReviews = [
    apiFeaturedReview ?? fallbackReview,
    ...reviews.filter(
      (review) => review.review_text.trim() !== verifiedReview.quote.trim()
    ),
  ];
  const ratedGoogleReviews = displayReviews.filter(
    (review) => review.source === "google" && review.rating !== null
  );
  const googleAverage = ratedGoogleReviews.length
    ? (
        ratedGoogleReviews.reduce((sum, review) => sum + (review.rating ?? 0), 0) /
        ratedGoogleReviews.length
      ).toFixed(1)
    : null;

  useEffect(() => {
    const controller = new AbortController();

    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Reviews are temporarily unavailable.");
        return response.json();
      })
      .then((payload) => {
        setReviews(Array.isArray(payload.reviews) ? payload.reviews : []);
      })
      .catch((error) => {
        if (!(error instanceof Error) || error.name !== "AbortError") {
          setReviewLoadError(true);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setNotice(null);

    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = {
      reviewer_name: String(values.get("reviewer_name") ?? ""),
      business_name: String(values.get("business_name") ?? ""),
      service_name: String(values.get("service_name") ?? ""),
      review_text: String(values.get("review_text") ?? ""),
      rating,
      website: String(values.get("website") ?? ""),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not submit your review.");

      form.reset();
      setRating(5);
      setNotice({
        type: "success",
        text: result.message || "Thank you. Your review has been submitted for approval.",
      });
    } catch (error) {
      setNotice({
        type: "error",
        text: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reviews" className="border-b border-line bg-bg" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Client feedback</p>
          <h2 id="reviews-heading" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Trusted by the people we build for.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-subtle md:text-base">
            Published client feedback, with Google reviews identified clearly and linked to our business profile.
          </p>
          {googleAverage ? (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-subtle">
              <span className="font-semibold text-white">{googleAverage}/5</span>
              <span className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} size={11} className="fill-gold" />)}
              </span>
              <span>{ratedGoogleReviews.length} Google {ratedGoogleReviews.length === 1 ? "review" : "reviews"}</span>
            </div>
          ) : null}
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/10">
            Review us on Google <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="card flex min-h-48 items-center justify-center rounded-xl p-6 text-sm text-subtle md:col-span-2 lg:col-span-3">
              <Loader2 size={18} className="mr-2 animate-spin" /> Loading client reviews…
            </div>
          ) : displayReviews.map((review) => (
            <article key={review.id} className="card flex h-full flex-col rounded-xl p-6">
              <div className="flex items-center justify-between gap-3">
                {review.rating !== null ? (
                  <div className="flex items-center gap-1" aria-label={review.rating + " out of 5 stars"}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} size={14} className={index < (review.rating ?? 0) ? "fill-gold text-gold" : "text-subtle/30"} />
                    ))}
                  </div>
                ) : (
                  <span className="text-[10px] text-subtle">Published Google review</span>
                )}
                <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-medium text-subtle">
                  {review.source === "google" ? "Google review" : "Client review"}
                </span>
              </div>
              <blockquote className="mt-5 flex-1 text-sm leading-7 text-white">
                “{review.review_text}”
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                {review.reviewer_photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={review.reviewer_photo_url} alt="" className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-sm font-semibold text-gold">
                    {review.reviewer_name.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{review.reviewer_name}</p>
                  <p className="truncate text-xs text-subtle">
                    {review.business_name || (review.source === "google" ? "Google customer" : "Vector Codes client")}
                    {review.service_name ? " · " + review.service_name : ""}
                  </p>
                </div>
                {review.source === "google" ? (
                  <ShieldCheck size={15} className="ml-auto shrink-0 text-gold" aria-label="Imported from Google" />
                ) : null}
              </div>
              {review.source === "google" ? (
                <a href="https://maps.google.com/maps?cid=6715868657792638627" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-gold hover:underline">
                  View Google Business Profile <ArrowUpRight size={12} />
                </a>
              ) : null}
            </article>
          ))}
        </div>
        {reviewLoadError ? (
          <p className="mt-4 text-center text-xs text-subtle">
            The live review feed is temporarily unavailable; the published Google review is still shown above.
          </p>
        ) : null}

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 rounded-2xl border border-line bg-surface p-6 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Share your experience</p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-white">Worked with us?</h3>
            <p className="mt-3 text-sm leading-relaxed text-subtle">
              Tell others what it was like working with Vector Codes. Every submission is reviewed before it appears publicly.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-subtle">
              <ShieldCheck size={15} className="text-gold" /> Reviews are moderated by our founder.
            </div>
          </div>

          <form onSubmit={submitReview} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-xs font-medium text-subtle">Your name *
                <input name="reviewer_name" required minLength={2} maxLength={160} autoComplete="name" className="min-h-11 rounded-lg border border-line bg-bg px-3 text-sm text-white outline-none transition focus:border-gold/60" placeholder="Full name" />
              </label>
              <label className="grid gap-1.5 text-xs font-medium text-subtle">Business name
                <input name="business_name" maxLength={160} autoComplete="organization" className="min-h-11 rounded-lg border border-line bg-bg px-3 text-sm text-white outline-none transition focus:border-gold/60" placeholder="Optional" />
              </label>
            </div>
            <label className="grid gap-1.5 text-xs font-medium text-subtle">Service or project
              <input name="service_name" maxLength={120} className="min-h-11 rounded-lg border border-line bg-bg px-3 text-sm text-white outline-none transition focus:border-gold/60" placeholder="e.g. Website development" />
            </label>
            <fieldset>
              <legend className="text-xs font-medium text-subtle">Your rating *</legend>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => {
                  const value = index + 1;
                  return (
                    <button key={value} type="button" onClick={() => setRating(value)} aria-label={value + " star" + (value > 1 ? "s" : "")} aria-pressed={rating === value} className="rounded p-1 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold">
                      <Star size={24} className={value <= rating ? "fill-gold text-gold" : "text-subtle/40"} />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs text-subtle">{rating}/5</span>
              </div>
            </fieldset>
            <label className="grid gap-1.5 text-xs font-medium text-subtle">Your review *
              <textarea name="review_text" required minLength={10} maxLength={3000} rows={4} className="resize-y rounded-lg border border-line bg-bg px-3 py-3 text-sm leading-6 text-white outline-none transition focus:border-gold/60" placeholder="Tell us about your experience…" />
            </label>
            <label className="hidden" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <button type="submit" disabled={submitting} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-semibold text-black transition hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : <><Send size={15} /> Submit review</>}
            </button>
            {notice ? <p role="status" className={"text-xs leading-5 " + (notice.type === "success" ? "text-emerald-400" : "text-red-400")}>{notice.text}</p> : null}
            <p className="text-[11px] leading-5 text-subtle">
              By submitting, you confirm this is your genuine experience. We may publish approved reviews with your name and feedback. See our <Link href="/privacy" className="text-gold underline">privacy notice</Link>.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
