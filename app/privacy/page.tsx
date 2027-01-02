import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice & Data Protection",
  description: "How Vector Codes Nigeria handles contact enquiries, client reviews, website analytics and personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-24">
      <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
        Privacy Notice &amp; <span className="text-gold">Data Protection</span>
      </h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-subtle">
        <p>
          This notice explains how Vector Codes Nigeria handles personal information when you use
          this website or contact us. We aim to handle information responsibly and in accordance
          with applicable Nigerian data-protection requirements, including the Nigeria Data
          Protection Act 2023.
        </p>
        <div>
          <h2 className="text-base font-semibold text-white">Who is responsible?</h2>
          <p className="mt-2">
            Vector Codes Nigeria is currently operated as a business brand. For privacy questions
            or requests about information handled through this website, contact
            hello@vectorcodes.com.ng.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">Information you provide</h2>
          <p className="mt-2">
            If you use the project enquiry form, the details you enter are used to prepare a
            message in WhatsApp. The form does not submit that enquiry to a Vector Codes database;
            the message is shared with us only if you choose to send it in WhatsApp. If you submit
            a review, we receive the name, optional business and service details, rating and review
            text you provide. Reviews are moderated before publication.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">Website analytics and local storage</h2>
          <p className="mt-2">
            This website loads Vercel Analytics and Google Tag Manager to help understand website
            usage and performance. Google Tag Manager may load additional tags configured in its
            container; the information collected depends on those tags and their settings. The
            website also uses browser local storage to remember your light/dark theme preference
            and whether you have dismissed the install prompt or visited before.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">How information is used and shared</h2>
          <p className="mt-2">
            We use information to respond to enquiries, review and publish approved feedback,
            improve the website, prepare proposals and deliver agreed services. Review submissions
            are processed through our Vector Control service. If you choose to continue an enquiry
            in WhatsApp, WhatsApp's own terms and privacy practices also apply. We do not sell
            personal information.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">Service providers</h2>
          <p className="mt-2">
            Website hosting and analytics are provided through Vercel. Google Tag Manager is
            provided by Google. Review submissions are sent to an API hosted on
            control.vectorcodes.com.ng. External links such as WhatsApp and Google open services
            governed by their respective privacy notices.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">Retention and security</h2>
          <p className="mt-2">
            We retain information for as long as reasonably necessary for the purpose for which it
            was collected, to manage an ongoing business relationship, or to meet applicable legal
            obligations. We use reasonable technical and organisational measures, but no internet
            transmission or storage system can be guaranteed completely secure.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">Your choices and rights</h2>
          <p className="mt-2">
            Depending on applicable law, you may request access to or correction or deletion of
            personal information, or raise an objection to certain processing. You can also manage
            cookies and local storage through your browser settings. To make a privacy request,
            email hello@vectorcodes.com.ng.
          </p>
        </div>
        <p className="text-xs">Last updated: 2 January 2027.</p>
      </div>
    </section>
  );
}
