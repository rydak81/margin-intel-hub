// Sponsor and partner configuration for MarketplaceBeta.
// These modules are designed to feel like useful recommendations, not generic ad inventory.

export type SponsorAudience =
  | "sellers"
  | "operators"
  | "agencies"
  | "saas"
  | "investors"
  | "service_providers"

export type SponsorTopic =
  | "all"
  | "platform"
  | "market"
  | "profitability"
  | "deals"
  | "tools"
  | "advertising"
  | "logistics"
  | "events"
  | "tactics"
  | "breaking"
  | "amazon"
  | "walmart"
  | "tiktok"
  | "shopify"
  | "agency_growth"

export type SponsorModuleType =
  | "tool-spotlight"
  | "operator-offer"
  | "partner-insight"
  | "sponsored-benchmark"

export type SponsorZone = "top-banner" | "sidebar" | "inline" | "footer"
export type SponsorPage = "home" | "article"

export interface SponsorConfig {
  id: string
  name: string
  partnerType: string
  moduleType: SponsorModuleType
  tagline: string
  description: string
  proofPoint: string
  useCase: string
  whyRelevant: string
  ctaText: string
  ctaUrl: string
  secondaryCtaText?: string
  secondaryCtaUrl?: string
  logoUrl?: string
  bannerImageUrl?: string
  bannerImageAlt?: string
  bannerAspectRatio?: string
  backgroundColor: string
  textColor: string
  badge: string
  trustLabel: string
  highlights: string[]
  audiences: SponsorAudience[]
  topics: SponsorTopic[]
  imageFocus?: Partial<Record<SponsorZone, string>>
}

export interface AdPlacement {
  id: string
  zone: SponsorZone
  sponsor: SponsorConfig
  active: boolean
  pages: (SponsorPage | "all")[]
  dismissible?: boolean
  sponsorPool?: SponsorConfig[]
}

export interface SponsorContext {
  topic?: string
  audiences?: string[]
}

function normalizeTopic(topic?: string): SponsorTopic | undefined {
  if (!topic) return undefined

  const mapping: Record<string, SponsorTopic> = {
    all: "all",
    breaking: "breaking",
    market: "market",
    market_metrics: "market",
    market_trends: "market",
    platform: "platform",
    platform_updates: "platform",
    profitability: "profitability",
    seller_profitability: "profitability",
    mergers_acquisitions: "deals",
    deals: "deals",
    tools: "tools",
    tools_technology: "tools",
    seller_tools: "tools",
    advertising: "advertising",
    advertising_marketing: "advertising",
    logistics: "logistics",
    logistics_supply_chain: "logistics",
    tactics: "tactics",
    strategy_tactics: "tactics",
    events: "events",
    amazon: "amazon",
    walmart: "walmart",
    tiktok: "tiktok",
    shopify: "shopify",
    agency_growth: "agency_growth",
  }

  return mapping[topic.replace(/-/g, "_").toLowerCase()]
}

function normalizeAudience(audience?: string): SponsorAudience | undefined {
  if (!audience) return undefined

  const mapping: Record<string, SponsorAudience> = {
    sellers: "sellers",
    operators: "operators",
    agencies: "agencies",
    saas: "saas",
    investors: "investors",
    service_providers: "service_providers",
    "service-providers": "service_providers",
  }

  return mapping[audience.toLowerCase()]
}

function moduleTypeLabel(type: SponsorModuleType): string {
  const labels: Record<SponsorModuleType, string> = {
    "tool-spotlight": "Tool Spotlight",
    "operator-offer": "Operator Offer",
    "partner-insight": "Partner Insight",
    "sponsored-benchmark": "Sponsored Benchmark",
  }

  return labels[type]
}

// No featured sponsors. Placements stay empty until a new partner is configured.
export const SPONSORS: Record<string, SponsorConfig> = {}

export const ALL_SPONSORS = Object.values(SPONSORS)

export const AD_PLACEMENTS: AdPlacement[] = []

function scoreSponsor(sponsor: SponsorConfig, context?: SponsorContext): number {
  let score = 0
  const normalizedTopic = normalizeTopic(context?.topic)
  const normalizedAudiences = (context?.audiences || [])
    .map(normalizeAudience)
    .filter(Boolean) as SponsorAudience[]

  if (normalizedTopic) {
    if (sponsor.topics.includes(normalizedTopic)) score += 5
    if (sponsor.topics.includes("all")) score += 1
  }

  if (normalizedAudiences.length > 0) {
    const audienceMatches = normalizedAudiences.filter((audience) => sponsor.audiences.includes(audience)).length
    score += audienceMatches * 3
  }

  if (sponsor.moduleType === "partner-insight") score += 0.5

  return score
}

function selectSponsor(placement: AdPlacement, context?: SponsorContext): SponsorConfig {
  const pool = placement.sponsorPool && placement.sponsorPool.length > 0
    ? placement.sponsorPool
    : [placement.sponsor]

  return [...pool].sort((left, right) => scoreSponsor(right, context) - scoreSponsor(left, context))[0]
}

export function getActivePlacements(
  page: SponsorPage,
  zone?: SponsorZone,
  context?: SponsorContext
): AdPlacement[] {
  return AD_PLACEMENTS
    .filter((placement) =>
      placement.active &&
      (placement.pages.includes(page) || placement.pages.includes("all")) &&
      (!zone || placement.zone === zone)
    )
    .map((placement) => ({
      ...placement,
      sponsor: selectSponsor(placement, context),
    }))
}

export function getModuleTypeLabel(type: SponsorModuleType): string {
  return moduleTypeLabel(type)
}
