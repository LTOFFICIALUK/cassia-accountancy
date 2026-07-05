import type { Metadata } from "next";
import { ContentImage } from "@/components/ContentImage";
import { CheckList } from "@/components/CheckList";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import {
  BUSINESS_LOCATION,
  CONTACT_MOBILE,
  CONTACT_MOBILE_DISPLAY,
  FOUNDER_EMAIL,
  FOUNDER_LINKEDIN,
  FOUNDER_NAME,
  QUALIFICATIONS,
} from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { buildAboutStructuredData, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Meet Sarah Cassia Davies MAAT — an AAT-qualified accountant based in Wirral, Merseyside, helping small business owners feel confident about their finances.",
  path: "/about",
  ogImage: IMAGES.og.about,
});

const AboutPage = () => {
  return (
    <>
      <JsonLd
        data={buildAboutStructuredData([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Hero
        headline={`Meet ${FOUNDER_NAME}`}
        subheading="An AAT-qualified accountant with a passion for helping small business owners feel more confident about their finances."
        ctaText="Book a Free Discovery Call"
        ctaHref="/contact"
        image={IMAGES.hero.about}
        compact
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <ContentImage
              image={IMAGES.content.founderPortrait}
              aspectRatio="3/4"
              className="w-full max-w-md lg:mx-auto"
            />

            <div>
              <SectionHeading title="Your Partner in Financial Clarity" centered={false} />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal-light">
                <p>
                  I&apos;m an AAT-qualified accountant with a passion for helping
                  small business owners feel more confident about their finances.
                </p>
                <p>
                  I understand that many business owners didn&apos;t start their
                  business to become experts in bookkeeping, tax and compliance.
                </p>
                <p>
                  My goal is to simplify the numbers, remove unnecessary stress and
                  help you build a stronger, more profitable business.
                </p>
                <p>
                  I&apos;m based in {BUSINESS_LOCATION} and work with clients
                  locally and across the UK — in person, by phone or online.
                </p>
              </div>

              <div className="mt-10 rounded-xl border border-sage/10 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-heading text-xl font-semibold text-sage">
                  Qualifications
                </h3>
                <div className="mt-4">
                  <CheckList items={QUALIFICATIONS} />
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-sage/10 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-heading text-xl font-semibold text-sage">
                  Get in Touch
                </h3>
                <ul className="mt-4 space-y-3 text-base text-charcoal-light">
                  <li>
                    <a
                      href={`mailto:${FOUNDER_EMAIL}`}
                      className="text-charcoal transition-colors hover:text-gold"
                    >
                      {FOUNDER_EMAIL}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${CONTACT_MOBILE}`}
                      className="text-charcoal transition-colors hover:text-gold"
                    >
                      {CONTACT_MOBILE_DISPLAY}
                    </a>
                  </li>
                  <li>
                    <a
                      href={FOUNDER_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal transition-colors hover:text-gold"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Who We Help"
            subtitle="We work with small business owners in Wirral, Merseyside and across the UK who want clear, practical accountancy support."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Sole Traders",
              "Freelancers",
              "Landlords",
              "Small Limited Companies",
              "Start-ups",
              "Self-employed Professionals",
              "Service-based Businesses",
              "Tradespeople",
            ].map((audience) => (
              <div
                key={audience}
                className="rounded-lg border border-sage/10 bg-cream px-4 py-3 text-center text-sm font-medium text-sage"
              >
                {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's talk about your business"
        description="Whether you're just starting out or looking for a more supportive accountant, we'd love to hear from you."
      />
    </>
  );
};

export default AboutPage;
