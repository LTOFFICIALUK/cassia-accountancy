import Link from "next/link";

type FurtherReadingArticle = {
  slug: string;
  title: string;
};

type FurtherReadingProps = {
  articles: readonly FurtherReadingArticle[];
};

export const FurtherReading = ({ articles }: FurtherReadingProps) => {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-sage/10 bg-cream/30 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-xl font-semibold text-sage">
          Further reading
        </h2>
        <ul className="mt-4 space-y-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/blog/${article.slug}`}
                className="text-base leading-relaxed text-charcoal-light transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                {article.title}
                <span aria-hidden="true" className="ml-1 text-gold">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
