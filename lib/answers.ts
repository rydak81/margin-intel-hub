/**
 * "Questions sellers ask" at /answers.
 *
 * Every dollar figure is either computed here from a marketplace's own page
 * (constants below, checked on CHECKED_ON) or read from lib/marketplace-fees.ts
 * / lib/amazon-holiday-peak-2026.ts. The size-tier FBA fulfillment dollars live
 * only in the holiday-peak module, which transcribes Amazon's 2026 rate card
 * (read 2026-10-21). Returns processing dollars are transcribed from the
 * December 16, 2026 analysis of Amazon's current and 2027 returns cards.
 * This file does not invent a 2027 per-SKU fulfillment rate.
 */
import { getAnalysis } from '@/lib/analysis'
import { PEAK_END, PEAK_START, STANDARD_ROWS, SURCHARGE_PCT, priceBand, withSurcharge, BAND_INDEX } from '@/lib/amazon-holiday-peak-2026'
import { getCategory, getMarketplace, orderFee, referralFee } from '@/lib/marketplace-fees'

export const ANSWERS_PATH = '/answers'
export const CHECKED_ON = '2026-11-19'
/** Walmart, TikTok Shop, and the Etsy sale answer were read on this date. The first six answers stay on CHECKED_ON. */
export const CHECKED_ON_2026_11_20 = '2026-11-20'
/** Sitemap date for the trading-card answer. The rates are the fee table and the November 20, 2026 analysis. */
export const CHECKED_ON_2026_11_25 = '2026-11-25'
/** Date the TikTok Shop US referral fee table was re-read for the seller-fees answer. */
export const CHECKED_ON_2026_12_07 = '2026-12-07'
/** Sitemap date for the eBay sale answer. The basic selling-fees page was re-read on this day. */
export const CHECKED_ON_2026_12_11 = '2026-12-11'
/** Sitemap date for the returns processing fee answer. The analysis re-read Amazon's returns and size-tier pages on this day. */
export const CHECKED_ON_2026_12_16 = '2026-12-16'
/** Sitemap date for the insertion-fee answer. The analysis re-read eBay's listing-fee pages on this day. */
export const CHECKED_ON_2026_12_17 = '2026-12-17'
/** Seller Central rate card transcription date. The logged-out help page did not return the table on CHECKED_ON. */
export const FBA_TIER_READ_ON = '2026-10-21'

export const ETSY_OFFSITE_HELP = 'https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work'
export const ETSY_FEES_HELP = 'https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy'
export const ETSY_FEES_POLICY = 'https://www.etsy.com/legal/fees/'
export const ETSY_PROCESSING_HELP = 'https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy'
export const EBAY_FEES_HELP = 'https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822'
export const EBAY_STORE_FEES_HELP = 'https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees?id=4809'
export const EBAY_SELLER_CENTER_FEES = 'https://www.ebay.com/sellercenter/selling/start-selling-on-ebay/seller-fees'
export const EBAY_FREE_LISTINGS_HELP = 'https://www.ebay.com/help/selling/listings/listing-tips/free-listings?id=4163'
export const AMAZON_PRICING = 'https://sell.amazon.com/pricing'
export const AMAZON_2027_UPDATE = 'https://sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027'
export const AMAZON_FBA_RATE_CARD = 'https://sellercentral.amazon.com/help/hub/reference/external/GABBX6GZPA8MSZGW?locale=en-US'
export const AMAZON_RETURNS_FEE_HELP = 'https://sellercentral.amazon.com/help/hub/reference/external/GZGEQLTM3RZXUV6T'
export const AMAZON_2027_FEE_SUMMARY = 'https://sellercentral.amazon.com/help/hub/reference/external/G201411300'
export const AMAZON_SIZE_TIERS = 'https://sellercentral.amazon.com/help/hub/reference/external/GG5KW835AHDJCH8W'
export const AMAZON_2027_KR_SUMMARY = 'https://sell.amazon.co.kr/update/amazon-new-updates/us-fee-changes-2027'
export const AMAZON_PEAK_ANNOUNCEMENT = 'https://sellercentral.amazon.com/seller-forums/discussions/t/3e31fbb7-04e0-4ed4-873e-f74b1052e2ff'
export const WALMART_PRICING_URL = 'https://marketplace.walmart.com/pricing/'
export const TIKTOK_REFERRAL_URL = 'https://seller-us.tiktok.com/university/essay?knowledge_id=5988482086864682&lang=en'
export const TIKTOK_SELLER_HOME_URL = 'https://seller.tiktok.com/'

/**
 * Slugs that returned HTTP 200 on marketplacebeta.com.
 * The first six were checked on CHECKED_ON and again on CHECKED_ON_2026_11_20.
 * The Walmart and TikTok Shop slugs were checked on CHECKED_ON_2026_11_20.
 * The TikTok Shop referral fee table was re-read on CHECKED_ON_2026_12_07.
 * The Amazon 2027 FBA slug returned 200 on marketplacebeta.com on 2026-11-20 at 9:40 PM ET.
 * The trading-card slug returned 200 on marketplacebeta.com on 2026-11-25.
 * The insertion-fee analysis is published in this build (2026-12-17).
 * The returns-processing-fee analysis is published in this build (2026-12-16).
 */
export const LIVE_ANALYSIS_SLUGS = [
  'etsy-offsite-ads-fees-2026',
  'etsy-vs-ebay-fees-2026-20-50-100',
  'ebay-per-order-fee-2026-under-10',
  'ebay-watch-fees-2026-15-percent-to-1000',
  'amazon-holiday-peak-fees-2026-fba-surcharge',
  'q4-2026-parcel-surcharge-calendar',
  'walmart-new-seller-savings-2026-worth-it',
  'tiktok-shop-referral-fee-6-or-8-percent',
  'amazon-2027-fba-fee-changes-storage-low-inventory',
  'ebay-trading-card-fees-2026-store-break-even',
  'ebay-insertion-fee-250-listings-2026',
  'amazon-returns-processing-fee-2027-size-tiers',
] as const

export type AnswerMarketplace = 'etsy' | 'amazon' | 'ebay' | 'walmart' | 'tiktok-shop'
export type AnswerJob = 'fees' | 'storage' | 'ads'

export interface AnswerSource {
  name: string
  url: string
  /** ISO date this source was read for the figures it supports. */
  checkedOn: string
}

export interface WorkedLine {
  label: string
  value: string
  detail: string
}

export interface WorkedExample {
  heading: string
  caption: string
  lines: WorkedLine[]
}

export interface AnswerLink {
  href: string
  label: string
  note: string
}

export interface AnswerPage {
  slug: string
  question: string
  description: string
  directAnswer: string
  marketplace: AnswerMarketplace
  jobs: AnswerJob[]
  sources: AnswerSource[]
  examples: WorkedExample[]
  checks: string[]
  feeLinks: AnswerLink[]
  analysisSlugs: string[]
  /** Extra questions after the direct answer. The direct answer stays the first FAQPage entity. */
  faqs?: AnswerFaq[]
}

export interface AnswerFaq {
  question: string
  answer: string
}

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const etsy = getMarketplace('etsy')!
const amazon = getMarketplace('amazon')!
const ebay = getMarketplace('ebay')!
const kitchen = getCategory('amazon', 'kitchen')!
const ebayMost = getCategory('ebay', 'most-categories')!

export const ETSY_TRANSACTION_PCT = etsy.categories[0].referralPct
export const ETSY_LISTING_FEE = etsy.listingFee!
export const ETSY_PROCESSING_PCT = etsy.paymentProcessingPct!
export const ETSY_PROCESSING_FLAT = etsy.paymentProcessingFlat!
export const AMAZON_REFERRAL_PCT = kitchen.referralPct
export const AMAZON_REFERRAL_MIN = kitchen.minFee!
export const AMAZON_PROFESSIONAL_MONTHLY = amazon.accountFee!.amount
/** sell.amazon.com/pricing, "$0.99 / item sold", read on CHECKED_ON. Not in the fee table. */
export const AMAZON_INDIVIDUAL_PER_ITEM = 0.99
export const EBAY_FVF_PCT = ebayMost.referralPct
export const EBAY_ORDER_FEE_SMALL = ebay.smallOrderFee!.amount
export const EBAY_ORDER_FEE_SMALL_UP_TO = ebay.smallOrderFee!.upTo
export const EBAY_ORDER_FEE_STANDARD = ebay.perOrderFee!
/** Most-categories marginal tail: 2.35% on the portion of one item over $7,500. */
export const EBAY_MOST_TAIL_PCT = ebayMost.tiers![1].pct
/**
 * No-Store zero insertion fee allowance and the per-listing rate after it.
 * Seller Center and the selling fees page, as quoted in the Dec 17, 2026 insertion-fee analysis.
 * Starter and Basic rates are from that analysis's Store table.
 */
export const EBAY_INSERTION_FREE_ALLOWANCE = 250
export const EBAY_INSERTION_FEE_NO_STORE = 0.35
export const EBAY_INSERTION_FEE_STARTER = 0.3
export const EBAY_INSERTION_FEE_BASIC = 0.25
export const EBAY_BASIC_FIXED_PRICE_ALLOWANCE = 1000

function insertionCharge(events: number, allowance: number, rate: number) {
  const over = Math.max(0, events - allowance)
  return { events, allowance, over, rate, fee: cents(over * rate) }
}

const insertionRenewals = insertionCharge(300, EBAY_INSERTION_FREE_ALLOWANCE, EBAY_INSERTION_FEE_NO_STORE)
const insertionMixed = insertionCharge(260, EBAY_INSERTION_FREE_ALLOWANCE, EBAY_INSERTION_FEE_NO_STORE)
const insertion400NoStore = insertionCharge(400, EBAY_INSERTION_FREE_ALLOWANCE, EBAY_INSERTION_FEE_NO_STORE)
const insertion400Starter = insertionCharge(400, EBAY_INSERTION_FREE_ALLOWANCE, EBAY_INSERTION_FEE_STARTER)
const insertion400Basic = insertionCharge(400, EBAY_BASIC_FIXED_PRICE_ALLOWANCE, EBAY_INSERTION_FEE_BASIC)
const INSERTION_STALE_RENEWALS = 100
const insertionStaleMonth = cents(INSERTION_STALE_RENEWALS * EBAY_INSERTION_FEE_NO_STORE)
const insertionStaleYear = cents(insertionStaleMonth * 12)

/**
 * FBA returns processing fee rates from Amazon's current and 2027 cards, as
 * transcribed in the December 16, 2026 size-tier analysis. Dollars are integer
 * cents so the worked examples match that article's arithmetic.
 */
export const AMAZON_RETURNS_XL_0_50_BASE = 26.33
export const AMAZON_RETURNS_XL_0_50_PER_LB = 0.38
export const AMAZON_RETURNS_MEDIUM_OVERSIZE_FLAT = 40.12
export const AMAZON_RETURNS_LONG_TIER_FLAT = 52.45
export const AMAZON_RETURNS_XL_50_70_BASE = 40.12
export const AMAZON_RETURNS_XL_50_70_PER_LB = 0.75
export const AMAZON_RETURNS_APPAREL_SMALL_MIN = 1.65
export const AMAZON_RETURNS_APPAREL_EXAMPLE = 2.19
export const AMAZON_RETURNS_BULKY_BASE = 6.74
export const AMAZON_RETURNS_BULKY_PER_LB = 0.32

const RETURNS_XL_BASE_CENTS = 2633
const RETURNS_XL_PER_LB_CENTS = 38
const RETURNS_MEDIUM_FLAT_CENTS = 4012
const RETURNS_LONG_FLAT_CENTS = 5245
const RETURNS_BAND_50_BASE_CENTS = 4012
const RETURNS_BAND_50_PER_LB_CENTS = 75

/** Current Extra-large 0 to 50 lb row: $26.33 plus $0.38 per pound above the first pound. */
export function amazonReturnsExtraLarge0to50Cents(pounds: number): number {
  return RETURNS_XL_BASE_CENTS + RETURNS_XL_PER_LB_CENTS * (pounds - 1)
}

/** Current Extra-large 50+ to 70 lb row, and 2027 medium oversize above 51 lb: $40.12 plus $0.75 per pound above 51 lb. */
export function amazonReturnsAbove51Cents(pounds: number): number {
  return RETURNS_BAND_50_BASE_CENTS + RETURNS_BAND_50_PER_LB_CENTS * (pounds - 51)
}

export function amazonReturnsExtraLarge0to50(pounds: number): number {
  return amazonReturnsExtraLarge0to50Cents(pounds) / 100
}

function returnsDelta(currentCents: number, nextCents: number) {
  return {
    current: currentCents / 100,
    next: nextCents / 100,
    change: (nextCents - currentCents) / 100,
  }
}

const returnsAt1 = returnsDelta(RETURNS_XL_BASE_CENTS, RETURNS_LONG_FLAT_CENTS)
const returnsAt20 = returnsDelta(amazonReturnsExtraLarge0to50Cents(20), amazonReturnsExtraLarge0to50Cents(20))
const returnsAt25 = returnsDelta(amazonReturnsExtraLarge0to50Cents(25), RETURNS_LONG_FLAT_CENTS)
const returnsAt30 = returnsDelta(amazonReturnsExtraLarge0to50Cents(30), RETURNS_MEDIUM_FLAT_CENTS)
const returnsAt40 = returnsDelta(amazonReturnsExtraLarge0to50Cents(40), RETURNS_LONG_FLAT_CENTS)
const returnsAt45 = returnsDelta(amazonReturnsExtraLarge0to50Cents(45), RETURNS_MEDIUM_FLAT_CENTS)
const returnsAt50 = returnsDelta(amazonReturnsExtraLarge0to50Cents(50), RETURNS_LONG_FLAT_CENTS)
const returnsAt60 = returnsDelta(amazonReturnsAbove51Cents(60), amazonReturnsAbove51Cents(60))

function signedUsd(delta: number): string {
  if (delta === 0) return usd(0)
  const body = usd(Math.abs(delta))
  return delta > 0 ? `+${body}` : `-${body}`
}

const FBA_ROW = STANDARD_ROWS.find(r => r.tier === 'Small standard' && r.weight === '6+ to 8 oz')!

export function fbaPeakBeforeSurcharge(price: number): number {
  return FBA_ROW.peak[BAND_INDEX[priceBand(price)]]
}

export function offsiteFee(orderTotal: number, rate: number): { raw: number; charged: number; capped: boolean } {
  const raw = cents(orderTotal * rate)
  const charged = Math.min(raw, 100)
  return { raw, charged, capped: raw > 100 }
}

function line(label: string, value: string, detail: string): WorkedLine {
  return { label, value, detail }
}

function etsyOrder(item: number, shipping: number) {
  const total = cents(item + shipping)
  const at15 = offsiteFee(total, 0.15)
  const at12 = offsiteFee(total, 0.12)
  return { total, at15, at12 }
}

const etsyPlain = etsyOrder(48, 7)
const etsyCap = etsyOrder(680, 40)
const etsyOptOut = etsyOrder(36, 8)

function ebaySale(item: number, shipping: number, taxRate: number) {
  const tax = cents((item + shipping) * taxRate)
  const total = cents(item + shipping + tax)
  const percentage = referralFee(total, ebayMost).amount
  const perOrder = orderFee(ebay, total)
  return { tax, total, percentage, perOrder, fees: cents(percentage + perOrder) }
}

const ebayWithExtras = ebaySale(40, 6, 0.06)
const ebayItemOnly = ebaySale(40, 0, 0)
const ebayTakeAt20 = ebaySale(20, 0, 0)
const ebayTakeAt100 = ebaySale(100, 0, 0)
const ebayAt10 = { total: 10, percentage: referralFee(10, ebayMost).amount, perOrder: orderFee(ebay, 10) }
const ebayJustOver = { total: 10.01, percentage: referralFee(10.01, ebayMost).amount, perOrder: orderFee(ebay, 10.01) }
const ebaySplitA = { total: 6, percentage: referralFee(6, ebayMost).amount, perOrder: orderFee(ebay, 6) }
const ebayCombined = { total: 12, percentage: referralFee(12, ebayMost).amount, perOrder: orderFee(ebay, 12) }
const athleticAt150 = cents(150 * 0.08)

function amazonOrder(price: number) {
  const referral = referralFee(price, kitchen).amount
  const before = fbaPeakBeforeSurcharge(price)
  const withFuel = withSurcharge(before)
  const fuel = cents(withFuel - before)
  const individual = cents(referral + withFuel + AMAZON_INDIVIDUAL_PER_ITEM)
  const professionalOrder = cents(referral + withFuel)
  const planPerHundred = cents(AMAZON_PROFESSIONAL_MONTHLY / 100)
  return { referral, before, withFuel, fuel, individual, professionalOrder, planPerHundred, withPlanSpread: cents(professionalOrder + planPerHundred) }
}

const amazon50 = amazonOrder(50)
const amazon100 = amazonOrder(100)

const impliedAveragePrice = cents(0.19 / 0.008)

const walmartApparel = getCategory('walmart', 'apparel-accessories')!
const tiktokHome = getCategory('tiktok-shop', 'home-supplies')!

export function walmartApparelFee(item: number, shippingHandling = 0, giftWrap = 0, other = 0) {
  const total = cents(item + shippingHandling + giftWrap + other)
  return { total, fee: referralFee(total, walmartApparel).amount }
}

const walmartAt12 = walmartApparelFee(12)
const walmartAt18 = walmartApparelFee(18)
const walmartWithShipping = walmartApparelFee(18, 4)

/** Standard WFS fulfillment fee for an already-rounded billed shipping weight, in pounds. */
export function wfsStandardFulfillmentFee(billedPounds: number): number {
  if (billedPounds <= 1) return 3.45
  if (billedPounds === 2) return 4.95
  if (billedPounds === 3) return 5.45
  if (billedPounds >= 4 && billedPounds <= 20) return cents(5.75 + 0.4 * (billedPounds - 4))
  if (billedPounds >= 21 && billedPounds <= 30) return cents(15.55 + 0.4 * (billedPounds - 21))
  if (billedPounds >= 31 && billedPounds <= 50) return cents(14.55 + 0.4 * (billedPounds - 31))
  return cents(17.55 + 0.4 * (billedPounds - 51))
}

export function wfsBilledPounds(unitWeightLb: number, lengthIn: number, widthIn: number, heightIn: number) {
  const dimensional = (lengthIn * widthIn * heightIn) / 139
  const basis = unitWeightLb < 1 ? unitWeightLb : Math.max(unitWeightLb, dimensional)
  const withPack = basis + 0.25
  const billedPounds = Math.ceil(withPack - 1e-9)
  return { dimensional, basis, withPack, billedPounds }
}

export function wfsBigBulkyFee(unitWeightLb: number) {
  const billedPounds = Math.ceil(unitWeightLb - 1e-9)
  const poundsOver90 = billedPounds - 90
  return { billedPounds, poundsOver90, fee: cents(155 + 0.8 * poundsOver90) }
}

export function wfsCubicFeet(lengthIn: number, widthIn: number, heightIn: number) {
  return (lengthIn * widthIn * heightIn) / 1728
}

export const WFS_UNDER_10_ADD = 1
export const WFS_APPAREL_ADD = 0.5
export const WFS_HAZMAT_ADD = 0.5
export const WFS_OVERSIZE_SMALL = 3
export const WFS_OVERSIZE_LARGE = 20
export const WFS_STORAGE_OFF_PEAK = 0.75
export const WFS_STORAGE_PEAK_ADD = 1.5
export const WFS_STORAGE_AGED = 2.25

const wfsWidget = wfsBilledPounds(6, 12, 10, 10)
const wfsWidgetFee = wfsStandardFulfillmentFee(wfsWidget.billedPounds)
const wfsWidgetDimShown = cents(wfsWidget.dimensional)
const wfsWidgetPackShown = cents(wfsWidgetDimShown + 0.25)
const wfsBulky = wfsBigBulkyFee(230.4)
const wfsCubicExact = wfsCubicFeet(10, 5.9, 5.9)
const wfsCubicShown = Math.round(wfsCubicExact * 1000) / 1000
const wfsDaily = WFS_STORAGE_OFF_PEAK / 30
const wfsStorage90 = cents(wfsCubicShown * 90 * wfsDaily)
const wfsStorageMonth = cents(wfsCubicShown * WFS_STORAGE_OFF_PEAK)
const wfsPeakRate = cents(WFS_STORAGE_OFF_PEAK + WFS_STORAGE_PEAK_ADD)
const wfsPeakMonth = cents(wfsCubicShown * wfsPeakRate)
const wfsAgedMonth = cents(wfsCubicShown * WFS_STORAGE_AGED)

export const TIKTOK_MOST_PCT = 6
export const TIKTOK_JEWELRY_FIVE_PCT = 5
export const TIKTOK_PREOWNED_PCT = 5

export function tiktokFeeBase(customerPayment: number, platformDiscount: number, tax: number) {
  return cents(customerPayment + platformDiscount - tax)
}

export function tiktokReferralAmount(base: number, ratePct: number) {
  return cents(base * (ratePct / 100))
}

const tiktokHomeBase = tiktokFeeBase(46, 0, 0)
const tiktokHomeFee = tiktokReferralAmount(tiktokHomeBase, tiktokHome.referralPct)
const tiktokJewelryBase = tiktokFeeBase(200, 0, 0)
const tiktokJewelryFee = tiktokReferralAmount(tiktokJewelryBase, TIKTOK_JEWELRY_FIVE_PCT)
const tiktokCollectiblesBase = tiktokFeeBase(12000, 0, 0)
const tiktokCollectiblesFee = tiktokReferralAmount(tiktokCollectiblesBase, TIKTOK_MOST_PCT)
const tiktokPreownedOnCollectiblesBase = tiktokReferralAmount(tiktokCollectiblesBase, TIKTOK_PREOWNED_PCT)

/** Order with no gift wrap and no sales tax. The processing help page names shipping and sales tax in that base. */
export function etsyTake(item: number, shipping: number) {
  const transactionBase = cents(item + shipping)
  const processingBase = transactionBase
  const transaction = cents(transactionBase * (ETSY_TRANSACTION_PCT / 100))
  const processing = cents(processingBase * (ETSY_PROCESSING_PCT / 100) + ETSY_PROCESSING_FLAT)
  const listing = ETSY_LISTING_FEE
  return { transactionBase, processingBase, transaction, processing, listing, total: cents(transaction + processing + listing) }
}

const etsySale = etsyTake(36, 8)

const tradingCards = getCategory('ebay', 'trading-cards')!
const tradingCardsStore = getCategory('ebay', 'trading-cards-store')!

function tradingCardOrder(total: number) {
  const noStorePct = referralFee(total, tradingCards).amount
  const storePct = referralFee(total, tradingCardsStore).amount
  const perOrder = orderFee(ebay, total)
  const noStore = cents(noStorePct + perOrder)
  const store = cents(storePct + perOrder)
  return { noStorePct, storePct, perOrder, noStore, store, saves: cents(noStore - store) }
}

const cardAt20 = tradingCardOrder(20)
const cardAt100 = tradingCardOrder(100)
const cardAt10000 = tradingCardOrder(10000)
const cardAt10070 = tradingCardOrder(10070)

export const ANSWER_PAGES: AnswerPage[] = [
  {
    slug: 'etsy-offsite-ads-fee',
    question: 'What is the Etsy Offsite Ads fee?',
    description: 'Etsy charges 15% or 12% of the order total, shipping included, when a buyer orders within 30 days of an offsite-ad click. The fee never exceeds $100.',
    directAnswer: 'Etsy charges 15% of the order total when a shop has always made less than $10,000 in any consecutive 365-day period, and 12% once it has reached $10,000. The fee applies when a buyer orders within 30 days of an offsite-ad click, includes shipping, and never exceeds $100 on one order.',
    marketplace: 'etsy',
    jobs: ['ads'],
    sources: [
      { name: "Etsy's Offsite Ads help page", url: ETSY_OFFSITE_HELP, checkedOn: CHECKED_ON },
      { name: "Etsy's fees and taxes help page", url: ETSY_FEES_HELP, checkedOn: CHECKED_ON },
      { name: "Etsy's Fees & Payments Policy", url: ETSY_FEES_POLICY, checkedOn: CHECKED_ON },
    ],
    examples: [
      {
        heading: 'A $48 item with $7 shipping',
        caption: 'Hypothetical US order. Gift wrap is $0. The Offsite Ads base is the item price plus the shipping you charge.',
        lines: [
          line('Item price', usd(48), 'Hypothetical listing price.'),
          line('Shipping charged to the buyer', usd(7), 'Included in the Offsite Ads base. US sales tax is not.'),
          line('Fee base', usd(etsyPlain.total), '$48.00 + $7.00.'),
          line('Fee at 15%', usd(etsyPlain.at15.charged), 'Shop has always stayed under $10,000 in any consecutive 365-day period.'),
          line('Fee at 12%', usd(etsyPlain.at12.charged), 'Shop has reached $10,000 in any consecutive 365-day period. Participation is then required for the life of the shop.'),
        ],
      },
      {
        heading: 'Where the $100 cap binds',
        caption: 'Hypothetical US order, gift wrap $0. The help page says the fee on one order never exceeds $100, whatever the order total.',
        lines: [
          line('Item price', usd(680), 'Hypothetical listing price.'),
          line('Shipping charged to the buyer', usd(40), 'Included in the base.'),
          line('Fee base', usd(etsyCap.total), '$680.00 + $40.00.'),
          line('15% before the cap', usd(etsyCap.at15.raw), '15% of $720.00.'),
          line('15% fee charged', usd(etsyCap.at15.charged), 'The help page caps one order at $100, so the charge is $100 rather than $108.00.'),
          line('12% fee charged', usd(etsyCap.at12.charged), '12% of $720.00 is $86.40, which is under the cap, so the cap does not change it.'),
        ],
      },
    ],
    checks: [
      'Shop Manager → Marketing → Offsite Ads. Open each order from the last seven days that Etsy marks as attributed and read the fee on that order.',
      'Payment account → the same order. Confirm the fee base is the item price plus shipping and gift wrap, and that US sales tax was left out.',
      'Divide the fee by that base. It should be 15% or 12%, and the fee on that one order should be $100 or less.',
      'Settings → Offsite Ads. If Opt out is still there, the shop is still on the under-$10,000 side of the rule.',
      'On the first of the month, compare item sales (not shipping) over the prior 365 days with $10,000. The policy counts item price times quantity, after discounts and cancelled orders, and leaves shipping, gift wrap, tax, and Etsy fees out of that total.',
    ],
    feeLinks: [
      { href: '/fees/etsy', label: 'Etsy fees by category', note: 'Transaction fee, listing fee, and US payment processing, beside the Offsite Ads line.' },
    ],
    analysisSlugs: ['etsy-offsite-ads-fees-2026', 'etsy-vs-ebay-fees-2026-20-50-100'],
  },
  {
    slug: 'can-i-turn-off-etsy-offsite-ads',
    question: 'Can I turn off Etsy Offsite Ads?',
    description: 'Opt out of Etsy Offsite Ads only while the shop has always made less than $10,000 in a 365-day period. After that, Etsy requires it for the life of the shop.',
    directAnswer: 'You can turn Offsite Ads off while your shop has always made less than $10,000 in any consecutive 365-day period. In Shop Manager, open Settings, then Offsite Ads, and choose Opt out. After the shop reaches $10,000, Etsy requires participation for the life of the shop.',
    marketplace: 'etsy',
    jobs: ['ads'],
    sources: [
      { name: "Etsy's Offsite Ads help page", url: ETSY_OFFSITE_HELP, checkedOn: CHECKED_ON },
      { name: "Etsy's Fees & Payments Policy", url: ETSY_FEES_POLICY, checkedOn: CHECKED_ON },
    ],
    examples: [
      {
        heading: 'The fee an opt-out removes on one order',
        caption: 'Hypothetical US order: $36 item, $8 shipping, no gift wrap. Opting out removes the Offsite Ads fee on a click that would have been attributed. The transaction fee, the listing fee, and payment processing still apply.',
        lines: [
          line('Fee base', usd(etsyOptOut.total), 'Item price plus shipping charged to the buyer.'),
          line('Offsite Ads fee at 15%', usd(etsyOptOut.at15.charged), 'Charged if the shop is still enrolled and the buyer orders within 30 days of the click.'),
          line('Offsite Ads fee after you opt out', usd(0), 'Available only while the shop has always stayed under $10,000 in any consecutive 365-day period.'),
          line('Offsite Ads fee at 12%', usd(etsyOptOut.at12.charged), 'The rate once the shop has reached $10,000. Opt-out is no longer available, including if sales later fall back under $10,000.'),
          line('Other Etsy fees, still charged', `${ETSY_TRANSACTION_PCT}% + ${usd(ETSY_LISTING_FEE)} + ${ETSY_PROCESSING_PCT}% + ${usd(ETSY_PROCESSING_FLAT)}`, 'US transaction, listing, and payment-processing fees from the fee table. They do not turn off with Offsite Ads.'),
        ],
      },
    ],
    checks: [
      'Shop Manager → Settings → Offsite Ads. If the page offers Opt out of Offsite Ads, the shop can still leave.',
      'After you confirm Opt out, reload that settings page and confirm the shop stays opted out.',
      'Payment account: filter recent activity for an Offsite Ads fee dated after the opt-out. A new fee means the order was attributed while the shop was still enrolled, or the opt-out did not stick.',
      'On the first of the month, add up item sales for the prior 365 days the way the Fees & Payments Policy describes. Shipping you charged is in the ad-fee base and is not in this $10,000 total.',
      'If the shop has already reached $10,000, stop looking for an off switch. The help page says participation is required for the life of the shop.',
    ],
    feeLinks: [
      { href: '/fees/etsy', label: 'Etsy fees by category', note: 'The fees that remain after an Offsite Ads opt-out.' },
    ],
    analysisSlugs: ['etsy-offsite-ads-fees-2026', 'etsy-vs-ebay-fees-2026-20-50-100'],
  },
  {
    slug: 'amazon-fba-fees-2027',
    question: 'What changes in Amazon FBA fees in 2027?',
    description: 'Fulfillment fees change January 15, 2027, by an average of $0.19 a unit. Storage and the low-inventory rule change February 1.',
    directAnswer: "Amazon's 2027 fee update puts most fulfillment-fee changes on January 15, 2027, including an average FBA fulfillment increase of $0.19 per unit. On February 1, 2027 it drops the storage-utilization surcharge, folds aged inventory into one age-based storage rate, and limits the low-inventory fee to SKUs under 28 days of supply on both four-week checks.",
    marketplace: 'amazon',
    jobs: ['fees', 'storage'],
    sources: [
      { name: "Amazon's 2027 US referral and FBA fee update", url: AMAZON_2027_UPDATE, checkedOn: CHECKED_ON },
    ],
    examples: [
      {
        heading: "Amazon's average, turned into a selling price",
        caption: 'Arithmetic on the two figures in the November 5, 2026 letter: an average increase of $0.19 per unit, about 0.8% of the average item’s selling price. This is the average Amazon published. It is not the change for any one SKU. Amazon says some products go up and some go down.',
        lines: [
          line('Average fulfillment increase', usd(0.19), 'Per unit sold, effective with the January 15, 2027 fulfillment changes.'),
          line('Share of the average selling price', '0.8%', 'Amazon’s figure for that average item.'),
          line('Implied average selling price', usd(impliedAveragePrice), '$0.19 ÷ 0.008. Our arithmetic from those two published figures.'),
          line('Your SKU', 'Open the dashboard', 'Amazon points sellers to the Fee Change Comparison dashboard in Profit Analytics and to the Revenue Calculator. This page does not print a 2027 size-tier rate.'),
        ],
      },
      {
        heading: 'The February 1 low-inventory test',
        caption: 'Hypothetical FNSKU. Amazon’s letter says the fee applies only when days of supply are below 28 on actual shipments in both the four weeks before the assessment date and the four weeks after. No dollar amount is attached, because the letter does not publish one.',
        lines: [
          line('Units on the assessment date', '56', 'The quantity Amazon records that day.'),
          line('Prior 28 days shipped', '112 units', '4 per day. Days of supply = 56 ÷ 4 = 14. Below 28.'),
          line('Following 28 days shipped', '56 units', '2 per day. Days of supply = 56 ÷ 2 = 28. The test is below 28, so 28 does not qualify.'),
          line('Does the fee test pass?', 'No', 'Both windows have to be below 28. One window at 28 keeps this check out.'),
          line('Same units, following window also at 4 per day', 'Yes', '56 ÷ 4 = 14 on both windows. Both are below 28, so this check meets the test Amazon described. The letter does not give the dollar fee.'),
        ],
      },
      {
        heading: 'Storage on February 1, by age',
        caption: 'Hypothetical units already in FBA on February 1, 2027. Amazon says inventory that turns in under six months will be flat or lower, and aged inventory will cost more, after the storage-utilization surcharge is removed and aged inventory is combined into one age-based monthly rate. No cubic-foot rate is stated in the letter.',
        lines: [
          line('Unit aged 5 months', 'Under six months', 'In the group Amazon says will be flat or lower.'),
          line('Unit aged 7 months', 'Aged inventory', 'In the group Amazon says will cost more under the combined age-based rate.'),
          line('Storage-utilization surcharge', 'Removed February 1, 2027', 'Amazon’s stated reason is to make it easier to stock up ahead of high-demand events.'),
        ],
      },
    ],
    checks: [
      'Seller Central → Profit Analytics → Fee Change Comparison. Read the account and the SKU, and ignore any average as a substitute for that SKU.',
      'Revenue Calculator on one fast seller. Compare the current fulfillment fee with the 2027 scenario the calculator shows. Write down that SKU’s number from the tool.',
      'Inventory age. List FNSKUs that will be past six months old on February 1, 2027. Those are the units Amazon says move to the higher age-based storage rate.',
      'Days of supply. For each FNSKU under 28 days of cover, note shipments in the last four weeks. The February 1 rule also waits for the four weeks after the assessment date, and charges only when both windows are below 28.',
      'Leave the fuel and logistics surcharge as its own line. Amazon’s letter says it remains unchanged and does not restate a new percent.',
    ],
    feeLinks: [
      { href: '/fees/amazon', label: 'Amazon referral fees by category', note: 'Current referral rates. The 2027 letter describes fulfillment, storage, and low-inventory changes and does not restate these category rates.' },
      { href: '/fees/amazon/holiday-peak-2026', label: 'Amazon holiday peak fulfillment fees', note: 'The 2026 peak schedule in force through January 14, 2027, with size-tier rates and the surcharge.' },
      { href: '/answers/amazon-returns-processing-fee-2027', label: 'What is the Amazon returns processing fee in 2027?', note: 'Returns processing fees move onto the 2027 size tiers. Standard-size rates stay the same. Some oversize items pay more.' },
    ],
    analysisSlugs: ['amazon-2027-fba-fee-changes-storage-low-inventory', 'amazon-holiday-peak-fees-2026-fba-surcharge', 'q4-2026-parcel-surcharge-calendar'],
  },
  {
    slug: 'how-much-does-amazon-take-from-a-sale',
    question: 'How much does Amazon take from a sale?',
    description: 'On a hypothetical $50 or $100 Home and Kitchen order, Amazon’s referral fee is 15%. FBA fulfillment and the $0.99 or $39.99 selling plan are separate lines.',
    directAnswer: "Amazon's take on one sale is three different charges. On a hypothetical $50 or $100 Home and Kitchen order with no shipping or gift wrap, the referral fee is 15%. Fulfillment is a separate FBA fee for the unit's size tier. The selling plan is either $0.99 per item or $39.99 a month.",
    marketplace: 'amazon',
    jobs: ['fees'],
    sources: [
      { name: "Amazon's selling fees page", url: AMAZON_PRICING, checkedOn: CHECKED_ON },
      { name: "Amazon's holiday peak fulfillment announcement", url: AMAZON_PEAK_ANNOUNCEMENT, checkedOn: CHECKED_ON },
      { name: "Amazon's 2026 US FBA fulfillment fee changes", url: AMAZON_FBA_RATE_CARD, checkedOn: FBA_TIER_READ_ON },
    ],
    examples: [
      {
        heading: 'Hypothetical $50 Home and Kitchen unit',
        caption: `One unit, small standard, shipping weight 6+ to 8 oz, no buyer shipping, no gift wrap. Referral is 15% of the item price because that base is empty of shipping and gift wrap (Amazon's selling fees page includes both when you charge them). Fulfillment is the 2026 peak rate for the $10 to $50 band, for a ship date from ${formatAnswerDate(PEAK_START)} through ${formatAnswerDate(PEAK_END)}. The ${SURCHARGE_PCT}% fuel and logistics surcharge is applied to the fulfillment fee. This is not a January 15, 2027 rate.`,
        lines: [
          line('Item price', usd(50), 'Home and Kitchen on the selling fees page. Our Kitchen row is the same 15% with a $0.30 minimum.'),
          line('Referral fee', usd(amazon50.referral), `15% of $50.00. The $0.30 minimum does not set this fee.`),
          line('FBA fulfillment, before the surcharge', usd(amazon50.before), `Peak 2026, small standard, 6+ to 8 oz, $10 to $50. Read ${FBA_TIER_READ_ON} from Amazon's rate card.`),
          line(`Fuel and logistics surcharge (${SURCHARGE_PCT}%)`, usd(amazon50.fuel), `${SURCHARGE_PCT}% of ${usd(amazon50.before)}, rounded to the cent. Amazon's holiday announcement, re-read ${CHECKED_ON}, still states ${SURCHARGE_PCT}% on top of peak fees.`),
          line('FBA fulfillment, with the surcharge', usd(amazon50.withFuel), `${usd(amazon50.before)} + ${usd(amazon50.fuel)}.`),
          line('Individual plan', usd(AMAZON_INDIVIDUAL_PER_ITEM), '$0.99 per item sold, from the selling fees page.'),
          line('Amazon on this order, Individual plan', usd(amazon50.individual), 'Referral + FBA with surcharge + the per-item plan fee.'),
          line('Professional plan', `${usd(AMAZON_PROFESSIONAL_MONTHLY)} / month`, 'Not a per-order fee. Called out on its own.'),
          line('Amazon on this order, Professional plan', usd(amazon50.professionalOrder), 'Referral + FBA with surcharge. The monthly plan is extra.'),
          line('Professional plan spread across 100 orders', usd(amazon50.planPerHundred), `Hypothetical: ${usd(AMAZON_PROFESSIONAL_MONTHLY)} ÷ 100. This order's share of the plan, plus referral and FBA, is ${usd(amazon50.withPlanSpread)}.`),
        ],
      },
      {
        heading: 'Hypothetical $100 Home and Kitchen unit',
        caption: 'Same size tier and the same zero shipping and gift wrap. $100 is in Amazon’s over-$50 fulfillment band, so the fulfillment dollar changes. The referral rate stays 15%.',
        lines: [
          line('Item price', usd(100), 'Home and Kitchen, 15%.'),
          line('Referral fee', usd(amazon100.referral), '15% of $100.00.'),
          line('FBA fulfillment, before the surcharge', usd(amazon100.before), `Peak 2026, small standard, 6+ to 8 oz, over $50. Read ${FBA_TIER_READ_ON}.`),
          line(`Fuel and logistics surcharge (${SURCHARGE_PCT}%)`, usd(amazon100.fuel), `${SURCHARGE_PCT}% of ${usd(amazon100.before)}.`),
          line('FBA fulfillment, with the surcharge', usd(amazon100.withFuel), `${usd(amazon100.before)} + ${usd(amazon100.fuel)}.`),
          line('Individual plan', usd(AMAZON_INDIVIDUAL_PER_ITEM), 'Per item sold.'),
          line('Amazon on this order, Individual plan', usd(amazon100.individual), 'Referral + FBA with surcharge + $0.99.'),
          line('Professional plan', `${usd(AMAZON_PROFESSIONAL_MONTHLY)} / month`, 'Same monthly fee as on the $50 order. It does not scale with the item price.'),
          line('Amazon on this order, Professional plan', usd(amazon100.professionalOrder), 'Referral + FBA with surcharge.'),
          line('Professional plan spread across 100 orders', usd(amazon100.planPerHundred), `Plus referral and FBA, ${usd(amazon100.withPlanSpread)} on this order.`),
        ],
      },
    ],
    checks: [
      'Payments report on a recent Home and Kitchen order. The referral line should be 15% of the item price plus any shipping and gift wrap you charged, or $0.30 if that is greater.',
      'Account settings → selling plan. Individual is $0.99 per item sold. Professional is $39.99 per month.',
      `Revenue Calculator for this SKU’s size tier. A unit that ships through ${PEAK_END} is on the peak column. A unit that ships on January 15, 2027 is on the 2027 schedule, which is a different page.`,
      'Fee preview: the fuel and logistics surcharge should be a percent of the fulfillment fee, not of the sale price.',
      'If the category on the fee report is not Home and Kitchen, use that category’s rate. The 15% above is this category only.',
    ],
    feeLinks: [
      { href: '/fees/amazon', label: 'Amazon referral fees by category', note: 'Every category rate, including the ones that are not 15%.' },
      { href: '/fees/amazon/kitchen', label: 'Amazon Kitchen referral fee', note: 'The 15% category used in the examples.' },
      { href: '/fees/amazon/holiday-peak-2026', label: 'Amazon holiday peak fulfillment fees', note: 'The full size-tier table behind the fulfillment lines above.' },
    ],
    analysisSlugs: ['amazon-holiday-peak-fees-2026-fba-surcharge'],
  },
  {
    slug: 'ebay-fees-include-shipping-and-tax',
    question: 'Do eBay fees include shipping and tax?',
    description: "eBay's final value fee uses the total amount of the sale: item price, handling, shipping collected from the buyer, and sales tax.",
    directAnswer: "eBay calculates the final value fee on the total amount of the sale. That total includes the item price, any handling charge, shipping collected from the buyer, and sales tax. A per-order fee of $0.30 or $0.40 is added on top. When a listing offers 1-day or international shipping plus a cheaper domestic option, eBay uses the cheaper domestic amount.",
    marketplace: 'ebay',
    jobs: ['fees'],
    sources: [
      { name: "eBay's selling fees page", url: EBAY_FEES_HELP, checkedOn: CHECKED_ON },
    ],
    examples: [
      {
        heading: 'A $40 item, $6 shipping, 6% sales tax',
        caption: 'Hypothetical US basic (non-Store) order in most categories, one item, standard seller performance, no handling charge. Sales tax is 6% of the item plus shipping, which is an assumption for the arithmetic, not an eBay rate. The final value percentage is 13.6% of the total amount of the sale.',
        lines: [
          line('Item price', usd(40), 'Hypothetical.'),
          line('Shipping collected from the buyer', usd(6), 'Included in the total amount of the sale.'),
          line('Sales tax', usd(ebayWithExtras.tax), '6% of $46.00, included in the total amount of the sale.'),
          line('Total amount of the sale', usd(ebayWithExtras.total), '$40.00 + $6.00 + $2.76.'),
          line('Final value fee', usd(ebayWithExtras.percentage), `13.6% of ${usd(ebayWithExtras.total)}, the most-categories rate on the first $7,500.`),
          line('Per-order fee', usd(ebayWithExtras.perOrder), 'The order is over $10.00, so the fee is $0.40.'),
          line('eBay fees on this order', usd(ebayWithExtras.fees), 'Final value fee plus the per-order fee.'),
          line('Same item with no shipping and no tax', usd(ebayItemOnly.fees), `13.6% of $40.00 is ${usd(ebayItemOnly.percentage)}, plus $0.40. The ${usd(cents(ebayWithExtras.fees - ebayItemOnly.fees))} gap is the final value fee on the $8.76 of shipping and tax.`),
        ],
      },
    ],
    checks: [
      'Open one recent order and add the item price, handling, shipping collected, and sales tax. That sum is the total amount of the sale the final value fee uses.',
      'On the fee breakdown, divide the final value fee by that sum. For most categories, under $7,500 per item, the rate on eBay’s page is 13.6%.',
      'If the listing offers 1-day or international shipping and a cheaper domestic option, confirm eBay calculated shipping from the cheaper domestic service.',
      'If you ship with eBay International Shipping and offered free domestic shipping, eBay’s page says there is no final value fee on shipping.',
      'Read the per-order fee as its own line. It is $0.30 at $10.00 or less and $0.40 over $10.00, on top of the percentage.',
    ],
    feeLinks: [
      { href: '/fees/ebay', label: 'eBay fees by category', note: 'Basic non-Store final value rates. The calculator assumes zero tax, so add tax the way the example above does when you model a real order.' },
      { href: '/fees/ebay/most-categories', label: 'eBay most-categories final value fee', note: 'The 13.6% rate used in the example, on the first $7,500 per item.' },
    ],
    analysisSlugs: ['etsy-vs-ebay-fees-2026-20-50-100', 'ebay-per-order-fee-2026-under-10', 'q4-2026-parcel-surcharge-calendar'],
  },
  {
    slug: 'ebay-per-order-fee',
    question: 'What is the eBay per-order fee?',
    description: 'eBay charges $0.30 per order at $10.00 or less and $0.40 above that, once per checkout. Athletic shoes at a $150 sale total do not pay it.',
    directAnswer: 'eBay adds one per-order fee on top of the final value percentage: $0.30 when the order is $10.00 or less, and $0.40 when it is over $10.00. The fee is once per checkout, not once per item. It is not charged on athletic shoes when the total amount of the sale is $150 or more.',
    marketplace: 'ebay',
    jobs: ['fees'],
    sources: [
      { name: "eBay's selling fees page", url: EBAY_FEES_HELP, checkedOn: CHECKED_ON },
    ],
    examples: [
      {
        heading: 'The $10.00 line',
        caption: 'Hypothetical single-item orders, most categories, no shipping, no tax, basic non-Store rate. The percentage is 13.6%. The per-order fee steps from $0.30 to $0.40 as the order crosses $10.00.',
        lines: [
          line('Order of $10.00', usd(cents(ebayAt10.percentage + ebayAt10.perOrder)), `13.6% is ${usd(ebayAt10.percentage)}. Per-order fee is ${usd(ebayAt10.perOrder)} because the order is $10.00 or less.`),
          line('Order of $10.01', usd(cents(ebayJustOver.percentage + ebayJustOver.perOrder)), `13.6% still rounds to ${usd(ebayJustOver.percentage)}. Per-order fee is ${usd(ebayJustOver.perOrder)}. The extra penny of price adds $0.10 of fee.`),
        ],
      },
      {
        heading: 'Two items, one checkout',
        caption: 'Hypothetical: two $6 items bought by the same buyer at one checkout with the same shipping method. eBay defines that as one order. Two separate checkouts would be two orders.',
        lines: [
          line('One combined order of $12.00', usd(cents(ebayCombined.percentage + ebayCombined.perOrder)), `13.6% of $12.00 is ${usd(ebayCombined.percentage)}. One per-order fee of ${usd(ebayCombined.perOrder)}.`),
          line('Two separate $6.00 orders', usd(cents(2 * (ebaySplitA.percentage + ebaySplitA.perOrder))), `Each order is $6.00, so each pays ${usd(ebaySplitA.percentage)} plus ${usd(ebaySplitA.perOrder)}. Two orders pay ${usd(cents(2 * (ebaySplitA.percentage + ebaySplitA.perOrder)))}.`),
          line('Difference', usd(cents(2 * (ebaySplitA.percentage + ebaySplitA.perOrder) - (ebayCombined.percentage + ebayCombined.perOrder))), 'Combining the checkout removes one per-order fee and calculates 13.6% once on $12.00.'),
        ],
      },
      {
        heading: 'Athletic shoes at $150',
        caption: 'Hypothetical athletic-shoe order. eBay’s selling fees page gives this category its own row: 8% when the total amount of the sale is $150 or more, and the per-order fee is not charged. Under $150 the same row is 13.6% and the per-order fee applies.',
        lines: [
          line('Total amount of the sale', usd(150), 'At the threshold on eBay’s athletic-shoe row.'),
          line('Final value fee', usd(athleticAt150), '8% of $150.00.'),
          line('Per-order fee', usd(0), 'eBay’s page says it is not charged on this row when the total amount of the sale is $150 or more.'),
          line('eBay fees on this order', usd(athleticAt150), 'The percentage only.'),
        ],
      },
    ],
    checks: [
      'On an order of $10.00 or less, the fee breakdown should show one $0.30 per-order fee, including when the order has more than one unit.',
      'On an order over $10.00, that line should be $0.40, still once.',
      'On a multi-item checkout with one shipping method, count per-order fees. eBay’s definition is one order, so there should be one fee.',
      'Athletic shoes: if the total amount of the sale is $150 or more, the per-order fee should be absent and the percentage should be 8%. Under $150, expect 13.6% plus the per-order fee.',
      'An eBay Store, a vehicle listing, and eBay Live use other fee pages. This $0.30 / $0.40 schedule is the basic page for sellers without a Store.',
    ],
    feeLinks: [
      { href: '/fees/ebay', label: 'eBay fees by category', note: 'The per-order fee sits on top of the category percentage. Our table uses $0.30 through $10 and $0.40 above.' },
      { href: '/fees/ebay/most-categories', label: 'eBay most-categories final value fee', note: '13.6% on the first $7,500 per item, the percentage in the $10 examples.' },
    ],
    analysisSlugs: ['ebay-per-order-fee-2026-under-10', 'etsy-vs-ebay-fees-2026-20-50-100', 'ebay-watch-fees-2026-15-percent-to-1000'],
  },
  {
    slug: 'how-much-does-walmart-take-from-a-sale',
    question: 'How much does Walmart take from a sale?',
    description: 'Walmart charges no monthly or setup fee. The referral fee is a category percent of the total sales price, including shipping, handling, and gift wrap.',
    directAnswer: 'Walmart Marketplace charges no monthly fee and no setup fee. On a completed sale it deducts a referral fee set by product category. The fee is a percent of the total sales price, which includes the item price, shipping and handling, gift wrap, and other charges. Nothing is deducted until the sale completes.',
    marketplace: 'walmart',
    jobs: ['fees'],
    sources: [
      { name: "Walmart Marketplace's pricing page", url: WALMART_PRICING_URL, checkedOn: CHECKED_ON_2026_11_20 },
    ],
    examples: [
      {
        heading: 'Apparel & Accessories at three totals',
        caption: 'Hypothetical US orders. Apparel & Accessories on the pricing page is 5% when the total sales price is $15 or less, 10% between $15 and $20, and 15% when it is greater than $20. The percent applies to the whole total. Shipping and handling, gift wrap, and other charges are inside that total. These prices sit inside the brackets, not on the $15 or $20 lines.',
        lines: [
          line('Item price $12, no other charges', usd(walmartAt12.fee), `Total sales price ${usd(walmartAt12.total)}. 5% of the whole ${usd(walmartAt12.total)}.`),
          line('Item price $18, no other charges', usd(walmartAt18.fee), `Total sales price ${usd(walmartAt18.total)}. 10% of the whole ${usd(walmartAt18.total)}.`),
          line('Item price $18 plus $4 shipping and handling', usd(walmartWithShipping.fee), `Total sales price ${usd(walmartWithShipping.total)}. Greater than $20, so 15% of the whole ${usd(walmartWithShipping.total)}, not 15% only on the part above $20.`),
          line('Monthly fee', usd(0), 'The pricing page says zero monthly or setup fees.'),
          line('Setup fee', usd(0), 'Same sentence on the pricing page. The referral fee is deducted once the sale completes.'),
          line('Walmart on the $22 order', usd(walmartWithShipping.fee), 'The referral fee only. The monthly and setup lines are $0.'),
        ],
      },
    ],
    checks: [
      'On one recent order, add the item price, shipping and handling, gift wrap, and any other charge. That sum is the total sales price the referral fee uses.',
      'Match the item to one row on the Walmart pricing page. Apparel over $20 is 15% of the whole total. A different category can be a different percent, or a percent that applies only to the portion above a threshold.',
      'Divide the referral fee by the total sales price. For the $22 apparel order above, that division is 15%.',
      'Look for a monthly subscription or a setup fee on the same pricing page. The page states zero monthly or setup fees.',
      'Read the exceptions on that page before using a flat 15%. Office Products are 15% except 12% for printer cartridges. Video game consoles are 8%. Outdoors Products and Sports are 15% except 8% for hunting trail monitors, binoculars, telescopes, spotting scopes, and night vision goggles.',
    ],
    feeLinks: [
      { href: '/fees/walmart', label: 'Walmart referral fees by category', note: 'Apparel & Accessories in this table uses the same 5%, 10%, and 15% whole-price tiers as the pricing page. The pricing page also lists rows and exceptions that are not all in this table.' },
      { href: '/fees/walmart/apparel-accessories', label: 'Walmart Apparel & Accessories referral fee', note: 'The category used in the example.' },
    ],
    analysisSlugs: ['walmart-new-seller-savings-2026-worth-it'],
  },
  {
    slug: 'walmart-wfs-fees',
    question: 'What are Walmart Fulfillment Services fees?',
    description: 'WFS sets the per-unit fee from shipping weight, with add-ons for a price under $10, apparel, and hazardous materials. Storage is per cubic foot.',
    directAnswer: 'Walmart Fulfillment Services charges a per-unit fulfillment fee based on shipping weight, plus add-ons. A price under $10 adds $1. Apparel and hazardous materials each add $0.50. Storage is $0.75 per cubic foot per month from January through September. October through December adds $1.50 per cubic foot after 30 days. After 12 months the rate is $2.25 per cubic foot.',
    marketplace: 'walmart',
    jobs: ['fees', 'storage'],
    sources: [
      { name: "Walmart Marketplace's pricing page", url: WALMART_PRICING_URL, checkedOn: CHECKED_ON_2026_11_20 },
    ],
    examples: [
      {
        heading: 'A 6 lb unit, 12 by 10 by 10 inches',
        caption: 'The dimensions and weight in Walmart\'s own standard-fulfillment example on the pricing page. The unit weighs at least 1 lb, so the page uses the greater of unit weight and dimensional weight. Dimensional weight is length times width times height, divided by 139. Then add 0.25 lb for packaging and round up to the next pound. This unit is not apparel, not hazardous, and not oversize. The pricing page does not state a retail price for it, so the under-$10 add-on is shown as its own line.',
        lines: [
          line('Unit weight', '6 lb', 'Greater than or equal to 1 lb, so dimensional weight is compared with it.'),
          line('Dimensional weight', `${usd(wfsWidgetDimShown).replace('$', '')} lb`, `12 × 10 × 10 / 139 = ${wfsWidget.dimensional.toFixed(5)}, which the pricing page rounds to ${wfsWidgetDimShown.toFixed(2)} lb. That is greater than 6 lb.`),
          line('Add packaging', `${wfsWidgetPackShown.toFixed(2)} lb`, `${wfsWidgetDimShown.toFixed(2)} + 0.25. The pricing page shows 8.88 lb.`),
          line('Billed shipping weight', `${wfsWidget.billedPounds} lb`, 'Rounded up to the next pound. The unrounded sum also rounds up to 9 lb.'),
          line('Standard fulfillment fee', usd(wfsWidgetFee), `$5.75 plus $0.40 for each pound over 4. 9 − 4 = 5, so $5.75 + $2.00.`),
          line('Retail price under $10', usd(WFS_UNDER_10_ADD), `Not in the pricing page's example. If this unit were priced under $10, add ${usd(WFS_UNDER_10_ADD)}, and the fulfillment fee would be ${usd(cents(wfsWidgetFee + WFS_UNDER_10_ADD))}.`),
          line('Apparel or hazardous materials', usd(WFS_APPAREL_ADD), `Each one adds ${usd(WFS_APPAREL_ADD)} on a standard item. This example is neither.`),
        ],
      },
      {
        heading: 'The standard weight rows and a big item',
        caption: 'The billed-weight rows on the same pricing page, at the first pound of each row, plus Walmart\'s big-and-bulky example. A unit over 150 lb, or over the standard length limits, uses the big-and-bulky row instead. That row is $155 plus $0.80 for each pound over 90, on unit weight rounded up, with no dimensional weight.',
        lines: [
          line('1 lb or less', usd(wfsStandardFulfillmentFee(1)), 'Flat fee. For a unit under 1 lb, the page says to use the unit weight.'),
          line('2 lb', usd(wfsStandardFulfillmentFee(2)), 'Flat fee.'),
          line('3 lb', usd(wfsStandardFulfillmentFee(3)), 'Flat fee.'),
          line('4 lb, start of the 4–20 lb row', usd(wfsStandardFulfillmentFee(4)), '$5.75 plus $0.40 for each pound over 4. At 4 lb the add-on is $0.'),
          line('21 lb, start of the 21–30 lb row', usd(wfsStandardFulfillmentFee(21)), '$15.55 plus $0.40 for each pound over 21.'),
          line('31 lb, start of the 31–50 lb row', usd(wfsStandardFulfillmentFee(31)), '$14.55 plus $0.40 for each pound over 31.'),
          line('51 lb, start of the 51 lb or more row', usd(wfsStandardFulfillmentFee(51)), '$17.55 plus $0.40 for each pound over 51.'),
          line('Big and bulky, 230.4 lb unit', usd(wfsBulky.fee), `Over 150 lb, so it is big and bulky. Rounded up to ${wfsBulky.billedPounds} lb. $155 + $0.80 × ${wfsBulky.poundsOver90} lb over 90.`),
        ],
      },
      {
        heading: 'Storage for a 10 by 5.9 by 5.9 inch unit',
        caption: 'Walmart\'s storage example on the pricing page: the unit is stored starting in March, for 90 days. Cubic feet are length times width times height, divided by 1,728. The page rounds that volume to 0.201 and divides the $0.75 monthly rate by 30. A 30-day month uses the monthly rate. The page says the price is based on a 30-day month.',
        lines: [
          line('Unit volume', `${wfsCubicShown.toFixed(3)} cu ft`, `(10 × 5.9 × 5.9) / 1,728. The unrounded value is ${wfsCubicExact.toFixed(6)}. The page uses 0.201.`),
          line('January–September, 90 days', usd(wfsStorage90), `$0.75 / 30 = $${wfsDaily.toFixed(3)} per day. 0.201 × 90 × $${wfsDaily.toFixed(3)} = ${usd(wfsStorage90)}.`),
          line('January–September, one 30-day month', usd(wfsStorageMonth), `0.201 × ${usd(WFS_STORAGE_OFF_PEAK)}.`),
          line('October–December, stored more than 30 days', usd(wfsPeakMonth), `The page says add ${usd(WFS_STORAGE_PEAK_ADD)} per cubic foot per month. ${usd(WFS_STORAGE_OFF_PEAK)} + ${usd(WFS_STORAGE_PEAK_ADD)} = ${usd(wfsPeakRate)}. 0.201 × ${usd(wfsPeakRate)} for a 30-day month.`),
          line('Stored more than 12 months', usd(wfsAgedMonth), `${usd(WFS_STORAGE_AGED)} per cubic foot per month. 0.201 × ${usd(WFS_STORAGE_AGED)} for a 30-day month.`),
        ],
      },
    ],
    checks: [
      'Decide standard or big and bulky before reading a fee. Standard is 150 lb or less, longest side 108 inches or less, and longest side plus girth 165 inches or less. Girth is 2 × (width + height). One miss moves the unit to big and bulky.',
      'For a unit of at least 1 lb, compare unit weight with dimensional weight (length × width × height / 139) and keep the greater one. Add 0.25 lb, then round up to the next pound.',
      `Add ${usd(WFS_UNDER_10_ADD)} when the retail price is under $10. Add ${usd(WFS_APPAREL_ADD)} for apparel and ${usd(WFS_HAZMAT_ADD)} for an item that is or contains a chemical, aerosol, pesticide, or battery.`,
      `Oversize, standard items only: add ${usd(WFS_OVERSIZE_SMALL)} when the longest side is over 48 inches and up to 96, the median side is over 30 inches, or length plus girth is over 105 and up to 130. Add ${usd(WFS_OVERSIZE_LARGE)} when the longest side is over 96 and up to 108, or length plus girth is over 130 and up to 165. On that larger add-on, the page also starts the unit weight at 90 lb.`,
      `Storage uses cubic feet. January through September is ${usd(WFS_STORAGE_OFF_PEAK)} per cubic foot per month. October through December stays at that rate for 30 days or less and adds ${usd(WFS_STORAGE_PEAK_ADD)} after 30 days. After 12 months the rate is ${usd(WFS_STORAGE_AGED)}.`,
    ],
    feeLinks: [
      { href: '/fees/walmart', label: 'Walmart referral fees by category', note: 'The referral fee is separate from WFS. This table does not list fulfillment or storage.' },
    ],
    analysisSlugs: [],
  },
  {
    slug: 'tiktok-shop-seller-fees',
    question: 'What are TikTok Shop seller fees?',
    description: "TikTok Shop's US referral fee is 6% for most categories, 5% for five jewelry sub-categories and Pre-Owned, and a flat 6% for Collectibles.",
    directAnswer: "TikTok Shop's US referral fee is 6% for most categories on its seller fee table. Five jewelry sub-categories are 5%. Pre-Owned categories are 5%. Collectibles rows (Cultural Items, Entertainment, Sports Collectibles, and Trading Cards & Accessories) are a flat 6%. The fee is the rate times customer payment plus any platform discount, minus tax, and the base includes customer-paid shipping.",
    marketplace: 'tiktok-shop',
    jobs: ['fees'],
    sources: [
      { name: "TikTok Shop's US referral fee table", url: TIKTOK_REFERRAL_URL, checkedOn: CHECKED_ON_2026_12_07 },
      { name: 'TikTok Shop US seller homepage', url: TIKTOK_SELLER_HOME_URL, checkedOn: CHECKED_ON_2026_11_20 },
    ],
    examples: [
      {
        heading: 'A $46 customer payment in Home Supplies',
        caption: 'Hypothetical order in a Home Supplies sub-category. Every Home Supplies row on the fee table is 6%. The table\'s formula is referral fee rate times (customer payment + platform discount − tax). The page says the base includes the shipping fee the customer paid. This $46 customer payment already includes that shipping. Platform discount and tax are $0. The table says it was updated December 1, 2026.',
        lines: [
          line('Customer payment', usd(46), 'Includes the shipping the customer paid.'),
          line('Platform discount', usd(0), 'Added in the formula, so a platform-funded discount does not shrink the base.'),
          line('Tax', usd(0), 'Subtracted in the formula.'),
          line('Fee base', usd(tiktokHomeBase), '$46.00 + $0.00 − $0.00.'),
          line('Referral fee at 6%', usd(tiktokHomeFee), '6% of $46.00. Home Supplies on the fee table.'),
          line('Setup fee', usd(0), 'The seller homepage says there is no setup fee to join, and states a 6% commission on each sale. The category table is the schedule, including the exceptions in the next example.'),
        ],
      },
      {
        heading: 'Where the table is not 6%',
        caption: 'Hypothetical orders. The table lowers five jewelry sub-categories from 6% to 5%: Diamond, Gold, Jade, Platinum, Carat Gold, and Ruby, Sapphire & Emerald, each under Jewelry Accessories & Derivatives. Every Pre-Owned row is 5%. Collectibles rows are a flat 6%: Collectibles+ Cultural Items; Collectibles+ Entertainment; Collectibles+ Sports Collectibles; and Collectibles+ Trading Cards & Accessories. The December 1, 2026 table does not list a 3% tier over $10,000.',
        lines: [
          line('Diamond sub-category, $200 base', usd(tiktokJewelryFee), `5% of ${usd(tiktokJewelryBase)}. Customer payment $200, no platform discount, no tax.`),
          line('Collectibles, $12,000 base', usd(tiktokCollectiblesFee), `6% of ${usd(tiktokCollectiblesBase)}. Collectibles+ rows on the fee table.`),
          line('Pre-Owned on the same $12,000 base', usd(tiktokPreownedOnCollectiblesBase), `5% of ${usd(tiktokCollectiblesBase)}. Every Pre-Owned row on the fee table.`),
        ],
      },
    ],
    checks: [
      'On one settlement, divide the referral fee by (customer payment + platform discount − tax). For a Home Supplies order, the table\'s rate is 6%.',
      'Confirm the shipping the customer paid is inside the customer-payment part of that base.',
      'Jewelry Accessories & Derivatives: Diamond, Gold, Jade, Platinum, Carat Gold, and Ruby, Sapphire & Emerald are 5%. Other jewelry rows on the table are 6%.',
      'Pre-Owned rows are a flat 5%. Collectibles rows (Cultural Items, Entertainment, Sports Collectibles, and Trading Cards & Accessories) are a flat 6%.',
      'The seller homepage states no setup fee. A Seller LIVE Auction order can be on a separate reduction policy. Use the category table for an order that is not on that policy.',
    ],
    feeLinks: [
      { href: '/fees/tiktok-shop', label: 'TikTok Shop referral fees by category', note: 'Home Supplies is 6% in this table, which matches the sub-categories in the example. The official table also lists 5% jewelry sub-categories, 5% Pre-Owned, and a flat 6% for Collectibles.' },
      { href: '/fees/tiktok-shop/home-supplies', label: 'TikTok Shop Home Supplies referral fee', note: 'The 6% category used in the $46 example.' },
    ],
    analysisSlugs: ['tiktok-shop-referral-fee-6-or-8-percent'],
  },
  {
    slug: 'how-much-does-etsy-take-from-a-sale',
    question: 'How much does Etsy take from a sale?',
    description: 'Etsy charges $0.20 to list, a 6.5% transaction fee on the item, shipping, and gift wrap, and US payment processing of 3% plus $0.25. Offsite Ads is separate.',
    directAnswer: 'On a US sale, Etsy charges a $0.20 listing fee, a 6.5% transaction fee, and payment processing of 3% plus $0.25. The transaction fee covers the order amount, including shipping and gift wrap. Processing uses the total sale price, including shipping and sales tax you charge. An attributed Offsite Ads order pays a separate fee.',
    marketplace: 'etsy',
    jobs: ['fees'],
    sources: [
      { name: "Etsy's fees and taxes help page", url: ETSY_FEES_HELP, checkedOn: CHECKED_ON_2026_11_20 },
      { name: "Etsy's payment processing help page", url: ETSY_PROCESSING_HELP, checkedOn: CHECKED_ON_2026_11_20 },
      { name: "Etsy's Offsite Ads help page", url: ETSY_OFFSITE_HELP, checkedOn: CHECKED_ON_2026_11_20 },
    ],
    examples: [
      {
        heading: 'A $36 item with $8 shipping and no gift wrap',
        caption: 'Hypothetical US order, one quantity, no sales tax charged. The transaction fee is 6.5% of the order amount, and the fees page says it applies to shipping and gift wrap. Gift wrap here is $0. Payment processing for a United States bank account is 3% + $0.25, taken from the total sale price including shipping and any sales tax charged. The listing fee is $0.20, charged when the item is listed, whether or not it sells. A second quantity in the same order adds another $0.20.',
        lines: [
          line('Item price', usd(36), 'Hypothetical.'),
          line('Shipping charged to the buyer', usd(8), 'In the transaction base and in the processing base.'),
          line('Gift wrap', usd(0), 'The transaction fee includes gift wrap when you charge it. This order charges none.'),
          line('Sales tax charged', usd(0), 'The processing page includes sales tax when you charge it. This order charges none.'),
          line('Transaction fee', usd(etsySale.transaction), `6.5% of ${usd(etsySale.transactionBase)}.`),
          line('Payment processing', usd(etsySale.processing), `3% of ${usd(etsySale.processingBase)} is ${usd(cents(etsySale.processingBase * 0.03))}, plus $0.25.`),
          line('Listing fee', usd(etsySale.listing), '$0.20 for this one listing.'),
          line('Etsy on this sale', usd(etsySale.total), 'Transaction + processing + the listing fee. Offsite Ads is not included.'),
        ],
      },
    ],
    checks: [
      'Open one order in the payment account. The transaction line should be 6.5% of the item price plus shipping and gift wrap. Shipping and gift wrap can show as their own transaction lines.',
      'For a US bank account, the processing line should be 3% of the total sale price, including shipping and any sales tax you charged, plus $0.25. The processing help page names those two additions and does not name gift wrap, so read that line on an order that charges gift wrap.',
      'The listing fee is $0.20 when you list, including when the item does not sell. Auto-renew is another $0.20. A second quantity sold in the same order adds $0.20.',
      'If the order is marked as Offsite Ads, that fee is separate from the three lines above. The Offsite Ads answer has the 15% and 12% rates and the $100 cap.',
      'A shop that has always stayed under $10,000 in a 365-day period can still opt out of Offsite Ads. After $10,000, the Offsite Ads help page says participation is required for the life of the shop.',
    ],
    feeLinks: [
      { href: '/fees/etsy', label: 'Etsy fees by category', note: 'The transaction fee is 6.5% in every category, with the $0.20 listing fee and US processing of 3% + $0.25.' },
      { href: '/fees/etsy/all-categories', label: 'Etsy all-categories transaction fee', note: 'The 6.5% rate used in the example.' },
      { href: '/answers/etsy-offsite-ads-fee', label: 'What is the Etsy Offsite Ads fee?', note: 'A separate fee when a buyer orders within 30 days of an offsite-ad click. It is not in the totals above.' },
    ],
    analysisSlugs: ['etsy-offsite-ads-fees-2026', 'etsy-vs-ebay-fees-2026-20-50-100'],
  },
  {
    slug: 'ebay-trading-card-fees',
    question: "What are eBay's trading card fees?",
    description: 'With no Store or a Starter Store, trading cards are 13.25% up to $7,500, then 2.35%. A Basic Store or higher is 12.35% up to $2,500, then 2.35%.',
    directAnswer: 'With no Store or a Starter Store, eBay charges 13.25% of the total up to $7,500 per item on trading cards, then 2.35%. A Basic Store or higher charges 12.35% up to $2,500 per item, then 2.35%. Orders of $10.00 or less add $0.30, and orders over $10.00 add $0.40. The total includes shipping and sales tax.',
    marketplace: 'ebay',
    jobs: ['fees'],
    sources: [
      { name: "eBay's selling fees page", url: EBAY_FEES_HELP, checkedOn: CHECKED_ON_2026_11_25 },
      { name: "eBay's Store selling fees page", url: EBAY_STORE_FEES_HELP, checkedOn: CHECKED_ON_2026_11_25 },
    ],
    examples: [
      {
        heading: 'A $20 card and a $100 card',
        caption: 'Hypothetical one-card orders. No shipping and no sales tax, so the total amount of the sale is the item price. No Store and a Starter Store use 13.25%. A Basic Store or higher uses 12.35%. Comic books use the same rates. The per-order fee is included.',
        lines: [
          line('$20, no Store or Starter Store', usd(cardAt20.noStore), '13.25% of $20.00, plus $0.40. The order is over $10.00.'),
          line('$20, Basic Store or higher', usd(cardAt20.store), '12.35% of $20.00, plus $0.40.'),
          line('Store saves on the $20 card', usd(cardAt20.saves), 'The difference between those two totals.'),
          line('$100, no Store or Starter Store', usd(cardAt100.noStore), '13.25% of $100.00, plus $0.40.'),
          line('$100, Basic Store or higher', usd(cardAt100.store), '12.35% of $100.00, plus $0.40.'),
          line('Store saves on the $100 card', usd(cardAt100.saves), 'The difference between those two totals.'),
        ],
      },
      {
        heading: "A $10,000 card and eBay's $10,070 example",
        caption: "Hypothetical totals, still with the per-order fee included. Above $2,500 the Basic Store rate is already 2.35%, while no Store stays at 13.25% until $7,500. The $10,070 row is the trading-card example on eBay's selling fees page: 13.25% of $7,500, plus 2.35% of $2,570, plus $0.40.",
        lines: [
          line('$10,000, no Store or Starter Store', usd(cardAt10000.noStore), '13.25% on the first $7,500, then 2.35% on the rest, plus $0.40.'),
          line('$10,000, Basic Store or higher', usd(cardAt10000.store), '12.35% on the first $2,500, then 2.35% on the rest, plus $0.40.'),
          line('Store saves on the $10,000 card', usd(cardAt10000.saves), 'The Basic Store rate drops to 2.35% at $2,500. No Store stays at 13.25% until $7,500.'),
          line('$10,070, no Store or Starter Store', usd(cardAt10070.noStore), '13.25% of $7,500, plus 2.35% of $2,570, plus $0.40.'),
        ],
      },
    ],
    checks: [
      'On one recent card order, add the item price, handling, shipping collected, and sales tax. That sum is the total amount of the sale the final value fee uses.',
      'No Store or a Starter Store: divide the final value fee by that sum. Up to $7,500 per item, the rate is 13.25%, then 2.35% on the rest.',
      'Basic Store or higher: 12.35% up to $2,500 per item, then 2.35%. Comic books use the same card rate. A Starter Store stays on 13.25%.',
      'Read the per-order fee as its own line. It is $0.30 at $10.00 or less and $0.40 over $10.00, once per order.',
      'For the standard envelope, price a raw card at $19.99 or less. The envelope cap is the item price, before shipping and tax. Authenticity Guarantee starts at $200.',
    ],
    feeLinks: [
      { href: '/fees/ebay/trading-cards', label: 'eBay trading card final value fee', note: '13.25% on the first $7,500 per item, then 2.35%, with no Store or a Starter Store. Comic books use this rate.' },
      { href: '/fees/ebay/trading-cards-store', label: 'eBay trading cards with a Basic Store or higher', note: '12.35% on the first $2,500 per item, then 2.35%.' },
      { href: '/fees/ebay', label: 'eBay fees by category', note: 'The per-order fee sits on top of the category percentage. $0.30 through $10 and $0.40 above.' },
      { href: '/holiday-2026', label: 'Holiday 2026 seller hub: peak fees, deadlines and returns', note: 'Shipping cutoffs, returns and peak fees, collected on one page.' },
    ],
    analysisSlugs: ['ebay-trading-card-fees-2026-store-break-even'],
  },
  {
    slug: 'how-much-does-ebay-take-from-a-sale',
    question: 'How much does eBay take from a sale?',
    description: "On a hypothetical $20 or $100 sale in most categories, with no Store, eBay's final value fee is 13.6% of the total, plus a $0.40 per-order fee.",
    directAnswer: `With no Store, eBay charges a ${EBAY_FVF_PCT}% final value fee in most categories on the total amount of the sale up to $7,500 per item, then ${EBAY_MOST_TAIL_PCT}% on the rest. The total includes item price, handling, shipping collected from the buyer, and sales tax. A per-order fee of ${usd(EBAY_ORDER_FEE_SMALL)} or ${usd(EBAY_ORDER_FEE_STANDARD)} is added on top.`,
    marketplace: 'ebay',
    jobs: ['fees'],
    sources: [
      { name: "eBay's selling fees page", url: EBAY_FEES_HELP, checkedOn: CHECKED_ON_2026_12_11 },
    ],
    examples: [
      {
        heading: 'A $20 sale in most categories',
        caption: `Hypothetical one-item order, no Store, standard seller performance. No handling, no shipping collected, and no sales tax, so the total amount of the sale is the item price. When you charge them, handling, shipping, and sales tax are in that total. The final value fee is ${EBAY_FVF_PCT}% because the total is under $7,500 per item. The portion over $7,500 is ${EBAY_MOST_TAIL_PCT}%. The order is over $10.00, so the per-order fee is ${usd(EBAY_ORDER_FEE_STANDARD)}.`,
        lines: [
          line('Item price', usd(20), 'Hypothetical.'),
          line('Handling', usd(0), 'Included in the total amount of the sale when you charge it.'),
          line('Shipping collected from the buyer', usd(0), 'Included in the total amount of the sale when you charge it. If the listing also offers 1-day or international shipping, eBay uses the cheaper domestic amount.'),
          line('Sales tax', usd(0), 'Included in the total amount of the sale when it is collected.'),
          line('Total amount of the sale', usd(ebayTakeAt20.total), '$20.00 + $0.00 + $0.00 + $0.00.'),
          line('Final value fee', usd(ebayTakeAt20.percentage), `${EBAY_FVF_PCT}% of ${usd(ebayTakeAt20.total)}.`),
          line('Per-order fee', usd(ebayTakeAt20.perOrder), `The order is over ${usd(EBAY_ORDER_FEE_SMALL_UP_TO)}, so the fee is ${usd(EBAY_ORDER_FEE_STANDARD)}.`),
          line('eBay fees on this order', usd(ebayTakeAt20.fees), 'Final value fee plus the per-order fee.'),
        ],
      },
      {
        heading: 'A $100 sale in most categories',
        caption: `Same order assumptions. $100 is still under $7,500 per item, so the final value percentage stays ${EBAY_FVF_PCT}%. The per-order fee stays ${usd(EBAY_ORDER_FEE_STANDARD)}.`,
        lines: [
          line('Item price', usd(100), 'Hypothetical.'),
          line('Handling', usd(0), 'Included in the total amount of the sale when you charge it.'),
          line('Shipping collected from the buyer', usd(0), 'Included in the total amount of the sale when you charge it.'),
          line('Sales tax', usd(0), 'Included in the total amount of the sale when it is collected.'),
          line('Total amount of the sale', usd(ebayTakeAt100.total), '$100.00 + $0.00 + $0.00 + $0.00.'),
          line('Final value fee', usd(ebayTakeAt100.percentage), `${EBAY_FVF_PCT}% of ${usd(ebayTakeAt100.total)}.`),
          line('Per-order fee', usd(ebayTakeAt100.perOrder), `The order is over ${usd(EBAY_ORDER_FEE_SMALL_UP_TO)}, so the fee is ${usd(EBAY_ORDER_FEE_STANDARD)}.`),
          line('eBay fees on this order', usd(ebayTakeAt100.fees), 'Final value fee plus the per-order fee.'),
        ],
      },
    ],
    checks: [
      'Open one recent order in most categories and add the item price, handling, shipping collected, and sales tax. That sum is the total amount of the sale the final value fee uses.',
      `Divide the final value fee by that sum. With no Store, under $7,500 per item, the rate on eBay's page is ${EBAY_FVF_PCT}%. The portion of the item over $7,500 is ${EBAY_MOST_TAIL_PCT}%.`,
      `Read the per-order fee as its own line. It is ${usd(EBAY_ORDER_FEE_SMALL)} at ${usd(EBAY_ORDER_FEE_SMALL_UP_TO)} or less and ${usd(EBAY_ORDER_FEE_STANDARD)} over ${usd(EBAY_ORDER_FEE_SMALL_UP_TO)}, once per order.`,
      'If the listing offers 1-day or international shipping and a cheaper domestic option, confirm eBay calculated shipping from the cheaper domestic service.',
      'An eBay Store, a vehicle listing, and eBay Live use other fee pages. Insertion fees, promoted listings, and an international order are separate from the totals above.',
    ],
    feeLinks: [
      { href: '/fees/ebay', label: 'eBay fees by category', note: 'Basic non-Store final value rates. The per-order fee sits on top of the category percentage. Calculators assume zero tax and handling.' },
      { href: '/fees/ebay/most-categories', label: 'eBay most-categories final value fee', note: `The ${EBAY_FVF_PCT}% rate used in the examples, on the first $7,500 per item, then ${EBAY_MOST_TAIL_PCT}%.` },
      { href: '/answers/ebay-fees-include-shipping-and-tax', label: 'Do eBay fees include shipping and tax?', note: 'How the total amount of the sale is built when the order has shipping and sales tax.' },
      { href: '/answers/ebay-per-order-fee', label: 'What is the eBay per-order fee?', note: `The ${usd(EBAY_ORDER_FEE_SMALL)} and ${usd(EBAY_ORDER_FEE_STANDARD)} lines, once per checkout.` },
    ],
    analysisSlugs: ['ebay-per-order-fee-2026-under-10', 'etsy-vs-ebay-fees-2026-20-50-100'],
  },
  {
    slug: 'ebay-insertion-fee',
    question: 'What is the eBay insertion fee?',
    description: 'Without a Store, eBay gives 250 free listings a month, then charges $0.35 per listing. Relists and renewals count.',
    directAnswer: "Without a Store, eBay gives up to 250 zero insertion fee listings each month. After that allowance, the insertion fee is $0.35 per listing, charged whether or not the item sells. New listings, relists, and each monthly Good 'Til Cancelled renewal all count toward the 250.",
    marketplace: 'ebay',
    jobs: ['fees'],
    sources: [
      { name: "eBay's Seller Center fees page", url: EBAY_SELLER_CENTER_FEES, checkedOn: CHECKED_ON_2026_12_17 },
      { name: "eBay's selling fees page", url: EBAY_FEES_HELP, checkedOn: CHECKED_ON_2026_12_17 },
      { name: "eBay's zero insertion fee listings page", url: EBAY_FREE_LISTINGS_HELP, checkedOn: CHECKED_ON_2026_12_17 },
      { name: "eBay's Store selling fees page", url: EBAY_STORE_FEES_HELP, checkedOn: CHECKED_ON_2026_12_17 },
    ],
    examples: [
      {
        heading: "300 Good 'Til Cancelled renewals, no Store",
        caption: "Hypothetical no-Store month in which 300 Good 'Til Cancelled listings renew and no new listing is created. eBay's zero insertion fee page counts each monthly renewal. Our arithmetic on the $0.35 rate: 50 events past the 250 allowance. This is not an eBay invoice figure.",
        lines: [
          line('Monthly renewals', String(insertionRenewals.events), "Good 'Til Cancelled listings that renew once in the month."),
          line('Zero insertion fee allowance', String(insertionRenewals.allowance), 'No Store. Auction-style and fixed price share this allowance.'),
          line('Events over the allowance', String(insertionRenewals.over), `${insertionRenewals.events} − ${insertionRenewals.allowance}. Ending a listing early does not give any of these back.`),
          line('Insertion fee', usd(insertionRenewals.fee), `${insertionRenewals.over} × ${usd(EBAY_INSERTION_FEE_NO_STORE)}. Charged per listing whether or not the item sells.`),
        ],
      },
      {
        heading: '200 renewals and 60 new listings',
        caption: "Hypothetical no-Store month: 200 Good 'Til Cancelled renewals, then 60 new fixed-price listings in a category that qualifies for the allowance. Our arithmetic, the same case as the insertion-fee analysis: 260 events, 10 past the allowance.",
        lines: [
          line("Good 'Til Cancelled renewals", '200', 'Each renewal counts toward the monthly allocation.'),
          line('New fixed-price listings', '60', 'New auction-style or fixed-price listings also count.'),
          line('Listing events', String(insertionMixed.events), '200 + 60. The live-listing count can be lower than this.'),
          line('Events over the allowance', String(insertionMixed.over), `${insertionMixed.events} − ${insertionMixed.allowance}.`),
          line('Insertion fee', usd(insertionMixed.fee), `${insertionMixed.over} × ${usd(EBAY_INSERTION_FEE_NO_STORE)}.`),
        ],
      },
      {
        heading: '400 listing events',
        caption: 'Hypothetical 400 listing events in a month, fixed price, in a category that is not excluded and is not a select category. The subscription is not included. Rates are the no-Store, Starter, and Basic rows in the insertion-fee analysis.',
        lines: [
          line('No Store', usd(insertion400NoStore.fee), `${usd(EBAY_INSERTION_FEE_NO_STORE)} after ${EBAY_INSERTION_FREE_ALLOWANCE}. ${insertion400NoStore.over} × ${usd(EBAY_INSERTION_FEE_NO_STORE)}.`),
          line('Starter', usd(insertion400Starter.fee), `${usd(EBAY_INSERTION_FEE_STARTER)} after ${EBAY_INSERTION_FREE_ALLOWANCE}. ${insertion400Starter.over} × ${usd(EBAY_INSERTION_FEE_STARTER)}.`),
          line('Basic', usd(insertion400Basic.fee), `${usd(EBAY_INSERTION_FEE_BASIC)} after ${EBAY_BASIC_FIXED_PRICE_ALLOWANCE.toLocaleString('en-US')} fixed-price listings in all categories. ${insertion400Basic.events} events are inside that allowance.`),
        ],
      },
    ],
    checks: [
      "Add last month's new listings, manual and automatic relists, and each Good 'Til Cancelled renewal. Do not subtract listings ended early. If that count is under 250 and you bought no optional upgrades, the insertion fee is $0.",
      'In Seller Hub or My eBay, open the Payments tab and filter to Fees. Compare the insertion fee lines for the last full month with that event count.',
      `A Good 'Til Cancelled renewal past the allowance costs ${usd(EBAY_INSERTION_FEE_NO_STORE)} without a Store. ${INSERTION_STALE_RENEWALS} of those renewals are ${usd(insertionStaleMonth)} a month, ${usd(insertionStaleYear)} a year.`,
      `If the count is over ${EBAY_INSERTION_FREE_ALLOWANCE} in most months, compare Store rates. Starter is ${usd(EBAY_INSERTION_FEE_STARTER)} after ${EBAY_INSERTION_FREE_ALLOWANCE}. Basic is ${usd(EBAY_INSERTION_FEE_BASIC)} after ${EBAY_BASIC_FIXED_PRICE_ALLOWANCE.toLocaleString('en-US')} fixed-price listings in all categories. The subscription is separate.`,
      "Free listings do not apply in Real Estate, the Motors categories Boats, Cars & Trucks, Motorcycles, Other Vehicles & Trailers, and Powersports, or the Business & Industrial categories Heavy Equipment, Food Trucks, Trailers & Carts, and Commercial Printing Presses. Those three Business & Industrial categories are a $20 insertion fee. Guitars & Basses are free, and men's and women's Athletic Shoes are free when the starting price is $150 or more.",
    ],
    feeLinks: [
      { href: '/fees/ebay', label: 'eBay fees by category', note: 'Final value fees and the per-order fee. The calculator leaves insertion fees out.' },
      { href: '/answers/how-much-does-ebay-take-from-a-sale', label: 'How much does eBay take from a sale?', note: 'The final value fee and the per-order fee on a completed sale. Separate from the insertion fee.' },
      { href: '/answers/ebay-per-order-fee', label: 'What is the eBay per-order fee?', note: `The ${usd(EBAY_ORDER_FEE_SMALL)} and ${usd(EBAY_ORDER_FEE_STANDARD)} lines, once per checkout.` },
    ],
    analysisSlugs: ['ebay-insertion-fee-250-listings-2026'],
    faqs: [
      {
        question: 'How many free listings does eBay give?',
        answer: "Up to 250 zero insertion fee listings a month without a Store or with a Starter Store, per eBay's zero insertion fee help page. Basic and higher Store packages get more.",
      },
      {
        question: 'How much is the eBay insertion fee after 250 listings?',
        answer: "Without a Store, $0.35 per listing, per eBay's selling fees page and Seller Center. With a Store, the Store selling fees page lists $0.30 for Starter and $0.25 to $0.05 for higher packages, depending on package and format.",
      },
      {
        question: 'Do I pay the insertion fee if the item does not sell?',
        answer: "Yes. Once the allowance is used, eBay's selling fees page says insertion fees are non-refundable if the item does not sell. The Store selling fees page credits that fee back for auction-style listings that end in a sale on Basic, Premium, Anchor, and Enterprise Stores, and exclusions apply.",
      },
      {
        question: "Do relists and Good 'Til Cancelled renewals count toward the 250?",
        answer: "Yes. eBay's zero insertion fee page counts manual and automatic relists, each monthly Good 'Til Cancelled renewal, and listings ended early.",
      },
      {
        question: 'Which categories do not get free eBay listings?',
        answer: 'Real Estate, the Motors categories Boats, Cars & Trucks, Motorcycles, Other Vehicles & Trailers, and Powersports, and the Business & Industrial categories Heavy Equipment, Food Trucks, Trailers & Carts, and Commercial Printing Presses, per the zero insertion fee page.',
      },
    ],
  },
  {
    slug: 'amazon-returns-processing-fee-2027',
    question: 'What is the Amazon returns processing fee in 2027?',
    description: 'Standard-size returns fees stay the same in 2027. New size tiers can raise some oversize fees. Apparel and shoes: January 15. Other categories: February 1.',
    directAnswer: "Amazon's 2027 returns processing fee keeps the same standard-size and bulky rates and applies them to new size tiers. Apparel and shoes change for units shipped from January 15, 2027. Other high-return categories change for units shipped from February 1, 2027. Some items of 50 lb or less move from a $26.33 base to a $52.45 base.",
    marketplace: 'amazon',
    jobs: ['fees'],
    sources: [
      { name: "Amazon's returns processing fee page", url: AMAZON_RETURNS_FEE_HELP, checkedOn: CHECKED_ON_2026_12_16 },
      { name: "Amazon's 2027 US referral and FBA fee summary", url: AMAZON_2027_FEE_SUMMARY, checkedOn: CHECKED_ON_2026_12_16 },
      { name: "Amazon's product size tiers page", url: AMAZON_SIZE_TIERS, checkedOn: CHECKED_ON_2026_12_16 },
      { name: "Amazon's Korean-language summary of the 2027 US fee changes", url: AMAZON_2027_KR_SUMMARY, checkedOn: CHECKED_ON_2026_12_16 },
    ],
    examples: [
      {
        heading: 'Long items that move to a $52.45 base',
        caption: `Hypothetical oversize items of 50 lb or less, whole-pound shipping weights, returns charged above the category threshold, units shipped from February 1, 2027. The current card is Extra-large 0 to 50 lb: ${usd(AMAZON_RETURNS_XL_0_50_BASE)} plus ${usd(AMAZON_RETURNS_XL_0_50_PER_LB)} per pound above the first pound. Large oversize, long oversize, and special oversize light are ${usd(AMAZON_RETURNS_LONG_TIER_FLAT)} plus ${usd(AMAZON_RETURNS_XL_50_70_PER_LB)} per pound above 71 lb, so below 71 lb the fee is ${usd(AMAZON_RETURNS_LONG_TIER_FLAT)}. Our arithmetic on Amazon's two rate cards. This is not an Amazon invoice figure.`,
        lines: [
          line('40 lb, longest side 80 in', signedUsd(returnsAt40.change), `Current Extra-large 0 to 50 lb ${usd(returnsAt40.current)}. 2027 large oversize ${usd(returnsAt40.next)}.`),
          line('25 lb, longest side 100 in, length plus girth 150 in', signedUsd(returnsAt25.change), `Current ${usd(returnsAt25.current)}. 2027 long oversize ${usd(returnsAt25.next)}.`),
          line('1 lb item in a $52.45 tier', signedUsd(returnsAt1.change), `Current base ${usd(returnsAt1.current)}, with no pounds above the first. 2027 flat ${usd(returnsAt1.next)}. The top of the range in the size-tier analysis.`),
          line('50 lb item in a $52.45 tier', signedUsd(returnsAt50.change), `Current ${usd(returnsAt50.current)}. 2027 flat ${usd(returnsAt50.next)}. The $52.45 base is ${usd(returnsAt50.change)} more than the 50 lb fee on the current card.`),
        ],
      },
      {
        heading: 'Oversize rows that rise, fall, or stay the same',
        caption: `Same assumptions. Medium oversize is up to 70 lb and a longest side up to 78 inches. The 2027 card is ${usd(AMAZON_RETURNS_MEDIUM_OVERSIZE_FLAT)} plus ${usd(AMAZON_RETURNS_XL_50_70_PER_LB)} per pound above 51 lb, so below 51 lb the fee is ${usd(AMAZON_RETURNS_MEDIUM_OVERSIZE_FLAT)}. The 60 lb row is the current Extra-large 50+ to 70 lb formula, ${usd(AMAZON_RETURNS_XL_50_70_BASE)} plus ${usd(AMAZON_RETURNS_XL_50_70_PER_LB)} per pound above 51 lb, on both cards.`,
        lines: [
          line('30 lb, longest side 75 in', signedUsd(returnsAt30.change), `Current Extra-large 0 to 50 lb ${usd(returnsAt30.current)}. 2027 medium oversize ${usd(returnsAt30.next)}.`),
          line('45 lb, longest side 75 in', signedUsd(returnsAt45.change), `Current ${usd(returnsAt45.current)}. 2027 medium oversize ${usd(returnsAt45.next)}. A heavier item in this tier can pay less.`),
          line('60 lb, longest side 50 in', signedUsd(returnsAt60.change), `Extra-large 50+ to 70 lb and 2027 medium oversize are both ${usd(returnsAt60.current)}.`),
          line('20 lb, longest side 65 in', signedUsd(returnsAt20.change), `Small oversize, longest side up to 72 inches, stays on ${usd(AMAZON_RETURNS_XL_0_50_BASE)} plus ${usd(AMAZON_RETURNS_XL_0_50_PER_LB)} a pound. Both cards are ${usd(returnsAt20.current)}.`),
        ],
      },
      {
        heading: 'Standard-size and bulky rates do not change',
        caption: 'Amazon prints the current card and the 2027 card one after the other. For small standard, large standard, and bulky items, every rate is the same on both. The apparel example on that page is a large standard T-shirt at the same dollar on both date labels. The rate card, the note under it, and the fee summary use January 15 for apparel and shoes.',
        lines: [
          line('Small standard', 'Same rate', `Apparel and shoes ${usd(AMAZON_RETURNS_APPAREL_SMALL_MIN)} to $1.95. Other items $1.78 to $2.21, by shipping weight up to 16 oz.`),
          line('Large standard', 'Same rate', `Apparel and shoes $2.04 to $3.69 up to 3 lb, then $3.89 plus $0.10 per half-pound. Other items $2.36 to $4.73 up to 3 lb, then $5.00 plus $0.05 per 4 oz.`),
          line('Apparel T-shirt example', usd(AMAZON_RETURNS_APPAREL_EXAMPLE), 'Amazon labels one example January 31 and February 1, and both labels are $2.19. The rate card date for apparel and shoes is January 15.'),
          line('Bulky', 'Same rate', `${usd(AMAZON_RETURNS_BULKY_BASE)} plus ${usd(AMAZON_RETURNS_BULKY_PER_LB)} per pound above the first pound, on small, medium, large, and extra-large bulky.`),
        ],
      },
    ],
    checks: [
      'Seller Central → FBA Fee Preview. Filter the product-size-tier field for Extra-large. Amazon’s size-tier page names that report as the place to find a product’s tier.',
      'For each of those SKUs, note the longest side and length plus girth and place it on Amazon’s 2027 size-tier table. Flag anything 50 lb or less with a longest side over 78 inches, or length plus girth over 130 inches. Those land in a tier with a $52.45 base.',
      'Open FBA Returns for the flagged SKUs and compare each return rate with its category threshold. A SKU under its threshold pays nothing on either card. Apparel and shoes are charged on every customer-returned unit, with no threshold.',
      'Keep the ship date. Apparel and shoes use the 2027 card for units shipped from January 15, 2027. Other high-return categories use it for units shipped from February 1. Apparel and shoes shipped through January 14, and other items shipped through January 31, stay on the current card even if they come back later.',
      'Confirm the exemptions before you model a fee: products that shipped fewer than 25 units in the month, and the first 200 units of each eligible new-to-FBA parent ASIN in the FBA New Selection program.',
    ],
    feeLinks: [
      { href: '/fees/amazon', label: 'Amazon referral fees by category', note: 'Referral and fulfillment fees. The calculator does not include returns processing fees.' },
      { href: '/answers/amazon-fba-fees-2027', label: 'What changes in Amazon FBA fees in 2027?', note: 'Fulfillment, storage, and the low-inventory rule. Separate from the returns processing fee.' },
      { href: '/fees/amazon/holiday-peak-2026', label: 'Amazon holiday peak fulfillment fees', note: 'Peak fulfillment fees run through January 14, 2027. The apparel returns card changes for units shipped from January 15.' },
    ],
    analysisSlugs: ['amazon-returns-processing-fee-2027-size-tiers'],
    faqs: [
      {
        question: 'Is Amazon raising the FBA returns processing fee in 2027?',
        answer: 'Not for standard-size or bulky items. Amazon’s returns processing fee page, re-read December 16, 2026, shows the same standard-size and bulky rates on the current and 2027 cards. The change is the move to the 2027 size tiers, which can raise the fee for some oversize items.',
      },
      {
        question: 'When does the 2027 returns processing fee start?',
        answer: 'Apparel and shoes change for units shipped starting January 15, 2027. Other products with a high return rate change for units shipped starting February 1, 2027, per Amazon’s 2027 fee summary. The Korean-language summary of the US changes gives the same two dates.',
      },
      {
        question: 'Which items pay more under the 2027 returns card?',
        answer: `Items of 50 lb or less that move from Extra-large 0 to 50 lb into large oversize, long oversize, or special oversize light. Those tiers are ${usd(AMAZON_RETURNS_LONG_TIER_FLAT)} plus ${usd(AMAZON_RETURNS_XL_50_70_PER_LB)} a pound above 71 lb. The current 0 to 50 lb row is ${usd(AMAZON_RETURNS_XL_0_50_BASE)} plus ${usd(AMAZON_RETURNS_XL_0_50_PER_LB)} a pound above the first pound. On that arithmetic, a 1 lb item is ${signedUsd(returnsAt1.change)} and a 50 lb item is ${signedUsd(returnsAt50.change)}.`,
      },
      {
        question: 'Does every return pay the fee?',
        answer: 'Apparel and shoes pay on every customer-returned unit. Other products pay only when the return rate is above the category threshold. Amazon exempts products that shipped fewer than 25 units in a month, and the first 200 units of each eligible new-to-FBA parent ASIN in the FBA New Selection program. Threshold examples on the December 16 table: Grocery and Gourmet 2.9%, Office Products 4.4%, Toys and Games 4.7%, Everything Else 4.8%, Home and Kitchen 8.1%, Furniture 9.6%, Eyewear 12.1%, and Backpacks, Handbags, and Luggage 12.8%. Amazon says it audits thresholds quarterly.',
      },
      {
        question: 'When do the first 2027 returns charges show up?',
        answer: 'Apparel and shoes are charged as returns are made. For other items, Amazon bills between the 7th and 15th of the third month after shipment. Units shipped in February 2027 are the first on the 2027 rows, so those charges land between May 7 and May 15, 2027.',
      },
    ],
  },
]

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

export function getAnswer(slug: string): AnswerPage | undefined {
  return ANSWER_PAGES.find(p => p.slug === slug)
}

export function answerPath(slug: string): string {
  return `${ANSWERS_PATH}/${slug}`
}

/**
 * The answer's updated date: the latest day a source on that page was read.
 * When every source was read the same day, that is also the published date.
 */
export function answerUpdatedOn(page: AnswerPage): string {
  return page.sources.reduce((latest, source) => source.checkedOn > latest ? source.checkedOn : latest, page.sources[0]?.checkedOn ?? CHECKED_ON)
}

/** The index lists every answer, so it moves when the newest answer does. */
export function answersIndexUpdatedOn(): string {
  return ANSWER_PAGES.reduce((latest, page) => {
    const updated = answerUpdatedOn(page)
    return updated > latest ? updated : latest
  }, CHECKED_ON)
}

export function answerTrackingSource(slug: string): `answers_${string}` {
  return `answers_${slug}`
}

export const ANSWER_PATHS: string[] = [ANSWERS_PATH, ...ANSWER_PAGES.map(p => answerPath(p.slug))]

export const MARKETPLACE_GROUPS: { key: AnswerMarketplace; label: string }[] = [
  { key: 'etsy', label: 'Etsy' },
  { key: 'amazon', label: 'Amazon' },
  { key: 'ebay', label: 'eBay' },
  { key: 'walmart', label: 'Walmart' },
  { key: 'tiktok-shop', label: 'TikTok Shop' },
]

export const JOB_GROUPS: { key: AnswerJob; label: string; blurb: string }[] = [
  { key: 'fees', label: 'Fees', blurb: 'What a marketplace deducts from the sale price, shipping, and tax.' },
  { key: 'storage', label: 'Storage & inventory', blurb: 'Fulfillment fees, storage, and the low-inventory test.' },
  { key: 'ads', label: 'Ads', blurb: 'Offsite Ads rates, the fee base, and when you can opt out.' },
]

export function answersIn(group: { marketplace?: AnswerMarketplace; job?: AnswerJob }): AnswerPage[] {
  return ANSWER_PAGES.filter(p => (group.marketplace ? p.marketplace === group.marketplace : true) && (group.job ? p.jobs.includes(group.job) : true))
}

export function relatedAnswers(slug: string): AnswerPage[] {
  const page = getAnswer(slug)
  if (!page) return []
  const rest = ANSWER_PAGES.filter(p => p.slug !== slug)
  const same = rest.filter(p => p.marketplace === page.marketplace)
  const other = rest.filter(p => p.marketplace !== page.marketplace)
  return [...same, ...other].slice(0, 5)
}

export function analysisLinksFor(page: AnswerPage): AnswerLink[] {
  return page.analysisSlugs.flatMap(slug => {
    if (!(LIVE_ANALYSIS_SLUGS as readonly string[]).includes(slug)) return []
    const article = getAnalysis(slug)
    if (!article) return []
    return [{ href: `/intelligence/analysis/${slug}`, label: article.seoTitle, note: `Analysis · ${article.publishedOn}` }]
  })
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? ''
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`
}

export function checkedLine(page: AnswerPage): string {
  const byDate = new Map<string, AnswerSource[]>()
  for (const source of page.sources) {
    const list = byDate.get(source.checkedOn) ?? []
    list.push(source)
    byDate.set(source.checkedOn, list)
  }
  return [...byDate.entries()].map(([date, sources]) => `Checked ${formatAnswerDate(date)} against ${joinNames(sources.map(s => s.name))}`).join('. ') + '.'
}

export function formatAnswerDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

export const AMAZON_EXAMPLE_50 = amazon50
export const AMAZON_EXAMPLE_100 = amazon100
export const EBAY_SHIPPING_EXAMPLE = { withExtras: ebayWithExtras, itemOnly: ebayItemOnly }
export const EBAY_ORDER_EXAMPLES = { at10: ebayAt10, justOver: ebayJustOver, split: ebaySplitA, combined: ebayCombined, athleticAt150 }
export const EBAY_TAKE_EXAMPLES = { at20: ebayTakeAt20, at100: ebayTakeAt100 }
export const ETSY_EXAMPLES = { plain: etsyPlain, cap: etsyCap, optOut: etsyOptOut }
export const AMAZON_2027_IMPLIED_PRICE = impliedAveragePrice
export const WALMART_SALE_EXAMPLES = { at12: walmartAt12, at18: walmartAt18, withShipping: walmartWithShipping }
export const WFS_EXAMPLES = {
  widget: { ...wfsWidget, dimShown: wfsWidgetDimShown, packShown: wfsWidgetPackShown, fee: wfsWidgetFee },
  bulky: wfsBulky,
  storage: {
    cubicExact: wfsCubicExact,
    cubicShown: wfsCubicShown,
    daily: wfsDaily,
    days90: wfsStorage90,
    month: wfsStorageMonth,
    peakRate: wfsPeakRate,
    peakMonth: wfsPeakMonth,
    agedMonth: wfsAgedMonth,
  },
}
export const TIKTOK_EXAMPLES = {
  home: { base: tiktokHomeBase, fee: tiktokHomeFee, rate: tiktokHome.referralPct },
  jewelry: { base: tiktokJewelryBase, fee: tiktokJewelryFee },
  collectibles: { base: tiktokCollectiblesBase, fee: tiktokCollectiblesFee },
  preownedOnCollectiblesBase: tiktokPreownedOnCollectiblesBase,
}
export const ETSY_SALE_EXAMPLES = { plain: etsySale }
export const TRADING_CARD_EXAMPLES = { at20: cardAt20, at100: cardAt100, at10000: cardAt10000, at10070: cardAt10070 }
export const EBAY_INSERTION_EXAMPLES = {
  renewals: insertionRenewals,
  mixed: insertionMixed,
  at400: { noStore: insertion400NoStore, starter: insertion400Starter, basic: insertion400Basic },
  stale: { renewals: INSERTION_STALE_RENEWALS, month: insertionStaleMonth, year: insertionStaleYear },
}
export const AMAZON_RETURNS_EXAMPLES = {
  at1: returnsAt1,
  at20: returnsAt20,
  at25: returnsAt25,
  at30: returnsAt30,
  at40: returnsAt40,
  at45: returnsAt45,
  at50: returnsAt50,
  at60: returnsAt60,
}
