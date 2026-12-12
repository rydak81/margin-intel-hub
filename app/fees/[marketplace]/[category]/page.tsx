import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PremiumSiteHeader } from "@/components/premium-site-header"
import { PremiumSiteFooter } from "@/components/premium-site-footer"
import { BriefCta } from "@/components/brief-cta"
import { BRIEF_CTA_KEYS } from "@/lib/brief-cta"
import { FeeCalculator } from "@/components/fee-calculator"
import {
  feeCategoryHref,
  formatVerifiedDate,
  getAllFeeRoutes,
  getCategory,
  getComparableCategories,
  getMarketplace,
  computeFeeBreakdown,
  rateLabel,
} from "@/lib/marketplace-fees"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { AMAZON_PEAK_PATH } from "@/lib/amazon-holiday-peak-2026"
import { RecommendedTools } from "@/components/recommended-tools"
import { SponsoredToolListing } from "@/components/sponsored-tool-listing"
import { sponsoredListingFor } from "@/lib/sponsored-listing"
import { getRecommendedOffers } from "@/lib/affiliates"
import { getPairsFor } from "@/lib/fee-compare"
import { ShareButtons } from "@/components/share-buttons"
import { SALE_PRICES, ogImageUrl, salePath } from "@/lib/sale-fee-pages"
import { TIKTOK_FEE_CHANGE_PATH } from "@/lib/tiktok-fee-change-2026"
import { feeCategoryCanonicalPath } from "@/lib/seo-indexing"
import { feeCategoryAnswerLink } from "@/lib/related-links"
import { FeeRelatedLinks } from "@/components/related-links"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://marketplacebeta.com"

interface PageProps {
  params: Promise<{ marketplace: string; category: string }>
}

export function generateStaticParams() {
  return getAllFeeRoutes()
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { marketplace: marketplaceSlug, category: categorySlug } = await params
  const marketplace = getMarketplace(marketplaceSlug)
  const category = getCategory(marketplaceSlug, categorySlug)

  if (!marketplace || !category) {
    return { title: "Fee not found | MarketplaceBeta" }
  }

  const verified = formatVerifiedDate(marketplace.lastVerified)
  const feeLabel = marketplace.feeName.replace(/\b\w/g, (c) => c.toUpperCase())
  // Tier-honest rate ("8%–15%") — search snippets get no room for the
  // qualifying note the page body carries, so the number itself must be true.
  const rate = rateLabel(category)
  // The date in the title is a real CTR lever on data queries — searchers scan
  // for recency before they click.
  const title = `${marketplace.shortName} ${feeLabel} for ${category.label}: ${rate} (${verified})`
  // Keyword and the rate come first. The trailing "see the full breakdown" line
  // is boilerplate and is what pushed these descriptions past 160 characters.
  const feePhrase = category.tiers ? `a ${rate} ${marketplace.feeName} (tiered by price)` : `a ${rate} ${marketplace.feeName}`
  const description = `${marketplace.name} charges ${feePhrase} on ${category.label}.`
  // Flat-rate marketplaces (TikTok Shop, Etsy) canonicalise to the marketplace
  // page; the rest are self-canonical. See lib/seo-indexing.ts.
  const canonical = `${SITE_URL}${feeCategoryCanonicalPath(marketplace.slug, category.slug)}`
  const image = ogImageUrl(`${marketplace.shortName} ${marketplace.feeName} for ${category.label}`, rate)

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "article", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

export default async function FeeCategoryPage({ params }: PageProps) {
  const { marketplace: marketplaceSlug, category: categorySlug } = await params
  const marketplace = getMarketplace(marketplaceSlug)
  const category = getCategory(marketplaceSlug, categorySlug)

  if (!marketplace || !category) {
    notFound()
  }

  const verified = formatVerifiedDate(marketplace.lastVerified)
  const comparable = getComparableCategories(marketplace.slug, category.label)
  const canonical = `${SITE_URL}/fees/${marketplace.slug}/${category.slug}`

  // Computed with the complete fee engine the calculator uses — including
  // listing, per-order, and processing fees — so the FAQ (and its JSON-LD)
  // can never contradict the interactive result.
  const example = computeFeeBreakdown({ salePrice: 29.99, unitCost: 0, marketplace, category })
  const cardAnswer = feeCategoryAnswerLink(marketplace.slug, category.slug)
  const exampleDetail = example.lines
    .map((line) => `${line.label} $${line.amount.toFixed(2)}`)
    .join(" + ")
  const faqs = [
    {
      question: `What is the ${marketplace.shortName} ${marketplace.feeName} for ${category.label}?`,
      answer: `${marketplace.name} charges a ${rateLabel(category)} ${marketplace.feeName} on ${category.label} sales.${
        category.note ? ` ${category.note}` : ""
      } The fee is calculated on the total sale price.`,
    },
    {
      question: `How much do I keep on a $29.99 ${category.label} sale on ${marketplace.shortName}?`,
      answer: `A $29.99 sale incurs $${example.totalFees.toFixed(2)} in total fees (${exampleDetail}), leaving $${example.netProceeds.toFixed(
        2,
      )} before product cost and fulfillment, assuming one item per order with zero buyer shipping, handling and collected tax. Account subscriptions and seller-specific surcharges are excluded.`,
    },
    ...(marketplace.fulfillmentName
      ? [
          {
            question: `Does the ${marketplace.feeName} include ${marketplace.fulfillmentName} fees?`,
            answer: `No. The ${category.referralPct}% ${marketplace.feeName} is separate from ${marketplace.fulfillmentName} fulfillment and storage fees, which are charged based on the size and weight of your product.`,
          },
        ]
      : []),
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Fees", item: `${SITE_URL}/fees` },
          {
            "@type": "ListItem",
            position: 2,
            name: marketplace.name,
            item: `${SITE_URL}/fees/${marketplace.slug}`,
          },
          { "@type": "ListItem", position: 3, name: category.label, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PremiumSiteHeader active="fees" />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400">
          <Link href="/fees" className="hover:text-sky-600 dark:hover:text-sky-400">
            Fees
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/fees/${marketplace.slug}`}
            className="hover:text-sky-600 dark:hover:text-sky-400"
          >
            {marketplace.shortName}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-900 dark:text-white">{category.label}</span>
        </nav>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {marketplace.shortName} {marketplace.feeName} for {category.label}
        </h1>

        {/* The answer, above the fold, in the first sentence. This is the whole
            reason the page ranks — burying it costs the position. */}
        <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-200">
          {marketplace.name} charges a{" "}
          <strong className="text-slate-900 dark:text-white">
            {category.referralPct}% {marketplace.feeName}
          </strong>{" "}
          on {category.label} sales, calculated on the total sale price.
          {category.note ? ` ${category.note}` : ""}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
          <span>Verified {verified}</span>
          <a
            href={marketplace.sourceUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-400"
          >
            Official {marketplace.shortName} fee schedule
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <ShareButtons
          className="mt-4"
          url={canonical}
          placement={`fee-${marketplace.slug}-${category.slug}`}
          text={`${marketplace.shortName} charges a ${rateLabel(category)} ${marketplace.feeName} on ${category.label}. Full breakdown + calculator:`}
        />
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
          <span>What {marketplace.shortName} takes from a sale of:</span>
          {SALE_PRICES.map((p) => (
            <Link key={p} href={salePath(marketplace.slug, p)} className="underline hover:text-sky-600">${p}</Link>
          ))}
        </p>

        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
          {marketplace.summary}
        </p>

        {marketplace.slug === "tiktok-shop" && (
          <p className="mt-3 text-sm">
            <Link href={TIKTOK_FEE_CHANGE_PATH} className="font-medium text-sky-600 underline underline-offset-4 hover:text-sky-700 dark:text-sky-400">
              Reported 8% vs published 6%: how to check which rate you pay
            </Link>
          </p>
        )}

        {cardAnswer ? (
          <p className="mt-3 text-sm">
            <Link href={cardAnswer.href} className="font-medium text-sky-600 underline underline-offset-4 hover:text-sky-700 dark:text-sky-400">
              {cardAnswer.label}
            </Link>
          </p>
        ) : null}

        <div className="mt-8">
          <FeeCalculator marketplace={marketplace} category={category} />
        </div>

        {marketplace.slug === "amazon" && (
          <p className="mt-6 text-sm">
            <Link href={AMAZON_PEAK_PATH} className="font-medium text-sky-600 underline underline-offset-4 hover:text-sky-700 dark:text-sky-400">
              Using FBA? Holiday peak fees and the 3.5% surcharge apply Oct 15, 2026 to Jan 14, 2027
            </Link>
          </p>
        )}

        {comparable.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {category.label} fees on other marketplaces
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {comparable.map(({ marketplace: other, category: otherCategory }) => {
                const delta = otherCategory.referralPct - category.referralPct
                return (
                  <Link
                    key={`${other.slug}:${otherCategory.slug}`}
                    href={`/fees/${other.slug}/${otherCategory.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-sky-400 hover:bg-sky-50/50 dark:border-white/10 dark:hover:border-sky-400/60 dark:hover:bg-sky-400/5"
                  >
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{other.shortName}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {otherCategory.label}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-slate-900 dark:text-white">
                        {otherCategory.referralPct}%
                      </p>
                      {delta !== 0 && (
                        <p
                          className={`text-xs ${
                            delta < 0
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {delta < 0 ? "" : "+"}
                          {delta.toFixed(2).replace(/\.?0+$/, "")} pts
                        </p>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Compare {marketplace.shortName} fees with other marketplaces
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {getPairsFor(marketplace.slug).map((pair) => {
              const other = pair.a.slug === marketplace.slug ? pair.b : pair.a
              return (
                <Link
                  key={pair.slug}
                  href={`/fees/compare/${pair.slug}`}
                  className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-white/10 dark:text-slate-300"
                >
                  {marketplace.shortName} vs {other.shortName}
                </Link>
              )
            })}
          </div>
        </section>

        <SponsoredToolListing
          listing={sponsoredListingFor("fees", [marketplace.slug])}
          placement={`fees-${marketplace.slug}`}
          className="mt-12"
        />

        <RecommendedTools
          offers={getRecommendedOffers({ marketplace: marketplace.slug, topic: "profitability" })}
          placement={`fees-${marketplace.slug}`}
          className="mt-12"
        />

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Common questions
          </h2>
          <dl className="mt-4 space-y-5">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-medium text-slate-900 dark:text-white">{faq.question}</dt>
                <dd className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            All {marketplace.shortName} categories
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {marketplace.categories
              .filter((c) => c.slug !== category.slug && feeCategoryHref(marketplace.slug, c))
              .map((c) => (
                <Link
                  key={c.slug}
                  href={feeCategoryHref(marketplace.slug, c)!}
                  className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-white/10 dark:text-slate-300 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                >
                  {c.label}{" "}
                  <span className="text-slate-400 dark:text-slate-500">{c.referralPct}%</span>
                </Link>
              ))}
          </div>
          <Link
            href={`/fees/${marketplace.slug}`}
            className="mt-5 inline-flex items-center gap-1.5 font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
          >
            Full {marketplace.shortName} fee table
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Same Related block as /fees/[marketplace]: the comparison page plus the newest analysis covering this marketplace. */}
        <FeeRelatedLinks marketplace={marketplace} />

        <BriefCta source={BRIEF_CTA_KEYS.feeCategory(marketplace.slug)} heading={`Know when ${marketplace.shortName} fees move`} />
      </main>

      <PremiumSiteFooter />
    </div>
  )
}
