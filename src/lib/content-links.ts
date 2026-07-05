import { BLOG_POSTS } from "@/lib/constants";

export type ArticleServiceLink = {
  href: string;
  prefix: string;
  linkLabel: string;
  suffix: string;
};

/** Natural closing links from articles to relevant service pages. */
export const ARTICLE_SERVICE_LINKS: Record<string, ArticleServiceLink> = {
  "what-is-making-tax-digital": {
    href: "/making-tax-digital",
    prefix: "If you're unsure where to start, ",
    linkLabel: "our Making Tax Digital support",
    suffix:
      " covers readiness reviews, software setup and ongoing submissions.",
  },
  "bookkeeping-mistakes-small-businesses": {
    href: "/bookkeeping-accounts",
    prefix: "If you'd like help staying on top of your records, ",
    linkLabel: "our bookkeeping and accounts support",
    suffix: " can take care of the day-to-day admin for you.",
  },
  "how-to-prepare-for-tax-return": {
    href: "/self-assessment",
    prefix: "If you'd prefer not to go it alone, ",
    linkLabel: "our self assessment support",
    suffix: " can prepare and submit your return on your behalf.",
  },
  "when-should-you-register-for-vat": {
    href: "/accounts-compliance",
    prefix: "If you'd like a second opinion on whether to register, ",
    linkLabel: "our accounts and compliance support",
    suffix: " can talk you through the implications for your business.",
  },
  "xero-vs-quickbooks": {
    href: "/bookkeeping-accounts",
    prefix: "Choosing software is easier with someone who uses both every day — ",
    linkLabel: "our bookkeeping and accounts support",
    suffix: " includes setup and ongoing cloud accounting help.",
  },
};

/** Related articles to show on service pages. Omit services with no relevant guides. */
export const SERVICE_FURTHER_READING: Record<string, readonly string[]> = {
  "/making-tax-digital": ["what-is-making-tax-digital"],
  "/bookkeeping-accounts": [
    "bookkeeping-mistakes-small-businesses",
    "xero-vs-quickbooks",
  ],
  "/self-assessment": ["how-to-prepare-for-tax-return"],
  "/accounts-compliance": ["when-should-you-register-for-vat"],
};

export const getFurtherReadingForService = (servicePath: string) => {
  const slugs = SERVICE_FURTHER_READING[servicePath] ?? [];

  return slugs.flatMap((slug) => {
    const post = BLOG_POSTS.find((entry) => entry.slug === slug);
    return post ? [post] : [];
  });
};
