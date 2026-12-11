import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "amazon-awd-capacity-limits-jan-7-2027",
  "seoTitle": "Amazon AWD Capacity Limits Start Jan 7",
  "metaDescription": "From Jan 7, 2027, Amazon won't let you create an AWD shipment that exceeds your total capacity. Dates, a worked example, what to check before Dec 17.",
  "headline": "Amazon starts enforcing AWD capacity limits on January 7: check your two allocations before you book January inbound",
  "dek": "Since November 9, Amazon has split each seller's AWD capacity into a palletizable pool and a standard pool, measured in cubic feet. From January 7, 2027, it stops you creating an AWD shipment that exceeds your total capacity for that pool. Open shipments count against you, the two pools don't share headroom, and the one fix you can still buy, a storage reservation, needs three weeks' notice and is billed on the full reserved volume from February 1.",
  "publishedOn": "2026-12-11",
  "updatedOn": "2026-12-11",
  "author": "MarketplaceBeta Intelligence",
  "reviewMode": "automated",
  "readTime": "6 min",
  "tags": [
    "Amazon",
    "AWD",
    "FBA",
    "inventory",
    "capacity",
    "2027"
  ],
  "takeaway": "Before your next AWD inbound, open Capacity Manager and check each pool, palletizable and standard, on its own: on-hand inventory plus open shipments plus the shipment you plan to create, against your allocation. From January 7, 2027, Amazon's help page says a shipment that exceeds your total capacity can't be created. Cancel open AWD shipments you won't send first; that frees room at no cost. If you still need space on January 7, a storage reservation has to be requested by Thursday, December 17, by our date arithmetic, and from February 1 it's billed on the full reserved volume whether you use it or not.",
  "forecastIds": [
    "F5"
  ],
  "newsletterSource": "campaign_kw_awd_capacity",
  "sections": [
    {
      "id": "answer",
      "title": "The short answer",
      "paragraphs": [
        "Amazon's [AWD capacity management help page](https://sellercentral.amazon.com/help/hub/reference/external/GUMBM5RYMJLCW4LE?locale=en-US), re-read December 11, 2026 in its US English version, says: \"We'll enforce maximum capacity starting January 7, 2027, so you must review your allocations and plan shipments accordingly.\" Until then, its FAQ says, \"you can still create shipments even if your utilization is above 100%.\"",
        "After January 7 the check happens when you create a shipment to AWD. Amazon compares \"your total utilization, which includes all on-hand and open AWD shipments\" with \"your total capacity, which is your base allocation plus any reservations,\" and \"if the shipment exceeds your total capacity, you won't be able to create the shipment.\" The palletizable and standard pools \"are evaluated separately against their own allocated capacity.\"",
        "The January 7 rule isn't a fee. It's a block on creating shipments. For sellers who restock FBA from AWD, a blocked AWD inbound in mid-January is a replenishment problem, not a line on the invoice."
      ]
    },
    {
      "id": "what-changed",
      "title": "What changed, and the dates that matter",
      "paragraphs": [
        "Amazon's page says that starting November 9, 2026, AWD base capacity \"will be allocated in two categories: palletizable facilities and standard facilities,\" measured in cubic feet and covering \"on-hand inventory and open shipments to AWD.\" The base allocation is \"calculated from your historical AWD usage,\" reviewed quarterly and shown six weeks in advance in Capacity Manager. Sellers new to AWD, or inactive for six months, get a default allocation that's refreshed after 13 weeks of AWD history.",
        "Two Amazon pages word the enforcement rule slightly differently, so we quote both. The FAQ says that from January 7 \"you won't be able to create new shipments for a facility type (Palletizable or Standard) if your usage there is above 100%.\" The Capacity enforcement section says: \"If the shipment exceeds your total capacity, you won't be able to create the shipment.\" Our reading is that this counts the shipment you're creating, so a shipment that pushes you over is blocked even if you're under 100% before it. We plan on the stricter section.",
        "The dates below are from Amazon's capacity page and its [storage reservation fees page](https://sellercentral.amazon.com/help/hub/reference/external/GHGQ5Z53Y5HKQKX9?locale=en-US), both re-read December 11, 2026, except where the row says otherwise."
      ],
      "table": {
        "caption": "AWD capacity and reservation dates · Sources: Amazon Seller Central help pages GUMBM5RYMJLCW4LE and GHGQ5Z53Y5HKQKX9 (US English), re-read Dec 11, 2026; Dec 17 is our date arithmetic",
        "headings": [
          "Date",
          "What happens",
          "Source"
        ],
        "rows": [
          [
            "Nov 9, 2026",
            "Base capacity split into palletizable and standard pools, in cubic feet",
            "Amazon capacity page"
          ],
          [
            "Dec 4, 2026",
            "One-time email window to ask for a higher base allocation closed",
            "Amazon capacity page"
          ],
          [
            "Thu, Dec 17, 2026",
            "Last day to request a storage reservation that starts Jan 7 (start must be at least 3 weeks after the request)",
            "Our arithmetic on Amazon's 3-week rule"
          ],
          [
            "Thu, Jan 7, 2027",
            "Enforcement starts. Approved allocation increases show in Capacity Manager by this date; denials are emailed on or before it",
            "Amazon capacity page"
          ],
          [
            "Through Jan 2027",
            "Storage reservations billed only for the space you use",
            "Amazon capacity page"
          ],
          [
            "Feb 1, 2027",
            "Reservation fees start: base AWD storage rate plus 5%, charged monthly on the reserved volume regardless of use",
            "Amazon reservation fees page"
          ],
          [
            "Mar 2027",
            "One-time allocation adjustments stay in effect until March; Amazon then plans quarterly refreshes",
            "Amazon capacity page"
          ]
        ]
      }
    },
    {
      "id": "why-it-matters",
      "title": "Why it matters: open shipments, two pools, and a reservation that costs money from February",
      "paragraphs": [
        "Open shipments use up capacity. Amazon counts \"on-hand inventory plus open shipments\" in utilization. A shipment plan you created in November and never sent still takes cubic feet from the pool you need in January. Amazon lists cancelling \"open shipments which you don't intend to ship\" as one of three ways out, next to waiting for inventory to sell down and buying a reservation.",
        "The pools don't share headroom. Spare palletizable capacity doesn't help a standard-facility shipment, and the reverse. Amazon's page says it is \"increasingly aligning our long-term capacity expansion with pallet-based storage,\" and its FAQ says sellers who can ship pallet-eligible inventory get \"broader capacity availability and more reservation options.\" Our reading: if your inventory can be palletized, look for room in the palletizable pool first, since that's where Amazon says it is expanding.",
        "A reservation fixes January but bills you in February. A reservation is a minimum of 1,000 cubic feet for 4 to 26 weeks at one AWD facility, requested at least three weeks before it starts. One that starts January 7 runs to at least February 4, by our arithmetic. Amazon's capacity page says reservations \"created in 2026 that extend into 2027 will be subject to commitment-based fees starting February 1, 2027.\" Its fees page sets the rate at the base AWD storage rate plus 5% and gives the example: \"If you reserve 1,000 cubic feet but only use 500 cubic feet, you'll still be charged for the full 1,000 cubic feet.\" Amazon says the base rate varies by region and links to its AWD fees page; we haven't priced it here.",
        "Here is a hypothetical seller's standard pool, to show how the check works. These figures are ours, not Amazon's, and the rule applied is the stricter enforcement section quoted above."
      ],
      "table": {
        "caption": "Hypothetical standard-facility pool on Jan 7, 2027, in cubic feet · Our illustration of the rule in Amazon's capacity page (re-read Dec 11, 2026); not Amazon figures",
        "headings": [
          "Option",
          "On-hand",
          "Open shipments",
          "New shipment",
          "Total with new shipment",
          "Total capacity",
          "Can it be created?"
        ],
        "rows": [
          [
            "Do nothing",
            "1,100",
            "300",
            "200",
            "1,600",
            "1,500",
            "No, 100 over"
          ],
          [
            "Cancel a 150 cu ft open shipment you won't send",
            "1,100",
            "150",
            "200",
            "1,450",
            "1,500",
            "Yes, 50 to spare"
          ],
          [
            "Add a 1,000 cu ft reservation",
            "1,100",
            "300",
            "200",
            "1,600",
            "2,500",
            "Yes; from Feb 1 billed on all 1,000 cu ft"
          ]
        ]
      },
      "bullets": [
        "Under the stricter reading, the \"No, 100 over\" result holds even though utilization before the new shipment is only 1,400/1,500 (93%), because adding the 200 cu ft shipment takes the total to 1,600."
      ]
    },
    {
      "id": "what-to-do",
      "title": "What to do this week",
      "paragraphs": [
        "In order, cheapest first:"
      ],
      "bullets": [
        "Read both tabs in Capacity Manager, AWD Palletizable facilities and AWD Standard facilities. Write down each pool's allocation, current usage and remaining capacity. Amazon's page says the Capacity Monitor widget on the AWD shipment creation and AWD Inventory pages splits usage into on-hand inventory and open shipments.",
        "Cancel AWD shipment plans you won't send. They count against you now and cost nothing to remove.",
        "List every AWD inbound you plan to create between January 7 and the end of February, by pool, and add each one to that pool's current usage. If any lands over the allocation, that's the shipment to move earlier, shrink, split across weeks, or send to FBA instead.",
        "If you asked for a higher base allocation before Amazon's December 4 cutoff, look in Capacity Manager and your email before January 7. Amazon says approved increases appear by January 7 and denials are emailed on or before it. Don't book freight against an increase you haven't seen.",
        "Decide on a reservation by December 17 if you need space on January 7. Size it to what you'll actually use in February, not to your January peak: from February 1 you pay for the full reserved volume at the base rate plus 5%, used or not. Amazon also notes a three-week cancellation period.",
        "Keep FBA stock covered through the switch. If AWD inbound slows, restock levels in FBA fall too. The low-inventory-level fee rules don't change until February 1, as our [2027 FBA fee changes piece](/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory) explains."
      ]
    },
    {
      "id": "watching",
      "title": "What we're watching next",
      "paragraphs": [],
      "bullets": [
        "Whether Amazon changes the January 7 date. As of December 11, 2026 its US English help page still showed it. We'll update this piece if it moves.",
        "AWD fee changes later in Q1. Amazon's [2027 US fee summary](https://sell.amazon.co.kr/update/amazon-new-updates/us-fee-changes-2027), an official Amazon page for sellers in Korea covering the US changes and re-read December 11, says AWD processing becomes $1.55 a box and transportation $1.58 per cubic foot from February 1, 2027, and that from March 1, 2027 AWD storage is priced by how long inventory has been stored, with stock held more than 12 months charged 2.5 times the standard rate. The same paragraph mentions the new reservation service; the English reservation fees page dates its fees to February 1, and we use that date.",
        "The first quarterly allocation refresh. Amazon says one-time adjustments last until March 2027 and that allocations are then refreshed quarterly \"based on your past AWD usage and forward-looking demand signals.\" A pool you leave empty in Q1 may come back smaller.",
        "Our forecast F5, that Amazon's 2027 changes raise net costs through surcharges and restructured fees rather than a headline referral increase, is graded on the [forecast scorecard](/intelligence/forecasts). Commitment-based reservation billing is one restructured fee we'll weigh when it is graded.",
        "Where this fits with the rest of the calendar: holiday peak fulfillment fees run through January 14, 2027 (our [peak fee audit](/intelligence/analysis/amazon-holiday-peak-fees-2026-fba-surcharge) and [peak fee page](/fees/amazon/holiday-peak-2026)), and most 2027 FBA rate changes start January 15 ([2027 FBA fee changes](/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory)). Rate pages are on our [Amazon fee table](/fees/amazon) and dated changes on the [fee change log](/fees/changelog)."
      ]
    },
    {
      "id": "faq",
      "title": "FAQ",
      "paragraphs": [],
      "bullets": [
        "When does Amazon start enforcing AWD capacity limits? January 7, 2027. Amazon's [capacity management page](https://sellercentral.amazon.com/help/hub/reference/external/GUMBM5RYMJLCW4LE?locale=en-US) says it will \"enforce maximum capacity starting January 7, 2027.\" Until then you can create shipments even above 100% utilization.",
        "What happens if I'm over my AWD capacity after January 7? You can't create a new AWD shipment that exceeds your total capacity for that pool. Amazon's options are to wait for inventory to deplete, cancel open shipments you don't intend to send, or request a storage reservation.",
        "Do open AWD shipments count toward my capacity? Yes. Amazon defines utilization as on-hand inventory plus open shipments, per pool.",
        "Can palletizable capacity cover a standard shipment? No. Amazon says shipments to palletizable and standard facilities are evaluated separately against their own allocations.",
        "How much does an AWD storage reservation cost? From February 1, 2027, the base AWD storage rate plus 5%, charged monthly on the reserved volume, not on what you use, per Amazon's [reservation fees page](https://sellercentral.amazon.com/help/hub/reference/external/GHGQ5Z53Y5HKQKX9?locale=en-US). The minimum is 1,000 cubic feet for four weeks. Through January 2027 you pay only for the space you use.",
        "What is the last day to reserve AWD space for January 7? Thursday, December 17, 2026, by our arithmetic: Amazon requires a reservation's start date to be at least three weeks after the request. Amazon reviews requests in the order received and may deny them if a facility is full, so earlier is safer.",
        "Where do these figures come from? Amazon's US English Seller Central help pages, re-read December 11, 2026. The worked example is our own hypothetical. Prepared through an automated research and editorial process with evidence checks; no individual human review of this revision is claimed. More operator analysis is on the [Intelligence hub](/intelligence), and our quarterly [Intelligence Dossier](/intelligence/dossier) tracks the wider fee picture."
      ]
    }
  ],
  "sources": [
    {
      "label": "Amazon Seller Central help: Amazon Warehousing and Distribution (AWD) capacity management (GUMBM5RYMJLCW4LE, US English)",
      "href": "https://sellercentral.amazon.com/help/hub/reference/external/GUMBM5RYMJLCW4LE?locale=en-US",
      "context": "Allocation split into palletizable and standard pools from Nov 9, 2026; enforcement from Jan 7, 2027; utilization = on-hand plus open shipments; pools evaluated separately; shipment exceeding total capacity can't be created; reservations 1,000 cu ft minimum, 4 to 26 weeks, at least 3 weeks' lead time, pay-for-use through Jan 2027 and commitment-based from Feb 1, 2027; adjustment window closed Dec 4, 2026, decisions by Jan 7, 2027; adjustments last until March 2027. Re-read Dec 11, 2026."
    },
    {
      "label": "Amazon Seller Central help: AWD storage reservation fees (GHGQ5Z53Y5HKQKX9, US English)",
      "href": "https://sellercentral.amazon.com/help/hub/reference/external/GHGQ5Z53Y5HKQKX9?locale=en-US",
      "context": "Effective Feb 1, 2027: node-level reservation at base AWD storage rate plus 5%, minimum 1,000 cu ft and 4 weeks, charged monthly on reserved capacity regardless of utilization. Re-read Dec 11, 2026."
    },
    {
      "label": "Amazon Global Selling Korea: 2027 US referral and FBA fee changes",
      "href": "https://sell.amazon.co.kr/update/amazon-new-updates/us-fee-changes-2027",
      "context": "Official Amazon summary of the US changes: AWD processing $1.55 a box and transportation $1.58 per cu ft from Feb 1, 2027; age-based AWD storage from Mar 1, 2027 with 2.5x the standard rate after 12 months. Re-read Dec 11, 2026."
    },
    {
      "label": "Amazon Selling Partners: Update to US Referral and Fulfillment by Amazon fees for 2027 (Nov 5, 2026)",
      "href": "https://sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027",
      "context": "Most 2027 changes take effect Jan 15, 2027; full summary covers Amazon Warehousing and Distribution. Re-read Dec 11, 2026."
    },
    {
      "label": "MarketplaceBeta: Amazon 2027 FBA fee changes",
      "href": "/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory",
      "context": "Jan 15 fulfillment rates, Feb 1 storage and low-inventory-level fee changes."
    },
    {
      "label": "MarketplaceBeta: Amazon peak fees audit",
      "href": "/intelligence/analysis/amazon-holiday-peak-fees-2026-fba-surcharge",
      "context": "Holiday peak fulfillment period, Oct 15, 2026 to Jan 14, 2027."
    },
    {
      "label": "MarketplaceBeta: Amazon holiday peak fee page",
      "href": "/fees/amazon/holiday-peak-2026",
      "context": "Peak rate context."
    },
    {
      "label": "MarketplaceBeta: Amazon fee table",
      "href": "/fees/amazon",
      "context": "Referral and FBA fee reference."
    },
    {
      "label": "MarketplaceBeta: Fee change log",
      "href": "/fees/changelog",
      "context": "Marketplace fee changes by date."
    },
    {
      "label": "MarketplaceBeta forecast scorecard",
      "href": "/intelligence/forecasts",
      "context": "F5 is graded there."
    },
    {
      "label": "MarketplaceBeta Intelligence Dossier",
      "href": "/intelligence/dossier",
      "context": "Quarterly fee and policy dossier."
    },
    {
      "label": "MarketplaceBeta Intelligence hub",
      "href": "/intelligence",
      "context": "Operator analysis index."
    }
  ]
} satisfies AnalysisArticle
