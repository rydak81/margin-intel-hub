#!/usr/bin/env python3
"""Deterministic known-answer calculator for the MarketplaceBeta eBay insertion-fee audit kit."""

from __future__ import annotations

import argparse
import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from typing import Any


PLANS = {
    "none": {"allowance": 250, "rate": Decimal("0.35")},
    "starter": {"allowance": 250, "rate": Decimal("0.30")},
    "basic": {"allowance": 1000, "rate": Decimal("0.25")},
    "premium": {"allowance": 10000, "rate": Decimal("0.10")},
    "anchor": {"allowance": 25000, "rate": Decimal("0.05")},
    "enterprise": {"allowance": 100000, "rate": Decimal("0.05")},
}
EVENT_TYPES = ("new_listing", "relist", "renewal", "early_ended")
REVIEW_TYPES = (
    "excluded_category",
    "second_category",
    "optional_upgrade",
    "promotion_or_credit",
    "unknown",
)
SCOPE = (
    "Ordinary eligible fixed-price listing events only. Exclusions, upgrades, second "
    "categories, promotions, auction credits and select-category allowances require separate review."
)


def nonnegative_count(mapping: dict[str, Any], key: str) -> int:
    value = mapping.get(key)
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise ValueError(f"{key} must be a non-negative integer")
    return value


def calculate(payload: dict[str, Any]) -> dict[str, Any]:
    plan_name = payload.get("store_plan")
    if plan_name not in PLANS:
        raise ValueError(f"store_plan must be one of: {', '.join(PLANS)}")
    month = payload.get("month")
    if not isinstance(month, str) or len(month) != 7 or month[4] != "-":
        raise ValueError("month must use YYYY-MM")

    counts = payload.get("eligible_event_counts")
    review = payload.get("separate_review")
    if not isinstance(counts, dict) or not isinstance(review, dict):
        raise ValueError("eligible_event_counts and separate_review must be objects")

    allowance_events = sum(nonnegative_count(counts, key) for key in EVENT_TYPES)
    separate_review_events = sum(nonnegative_count(review, key) for key in REVIEW_TYPES)
    plan = PLANS[plan_name]
    over = max(0, allowance_events - plan["allowance"])
    estimate = (Decimal(over) * plan["rate"]).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    return {
        "month": month,
        "store_plan": plan_name,
        "allowance": plan["allowance"],
        "rate_usd": float(plan["rate"]),
        "allowance_events": allowance_events,
        "events_over_allowance": over,
        "simple_insertion_fee_estimate_usd": float(estimate),
        "separate_review_events": separate_review_events,
        "scope": SCOPE,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("--expect", type=Path)
    args = parser.parse_args()

    result = calculate(json.loads(args.input.read_text(encoding="utf-8")))
    print(json.dumps(result, indent=2, sort_keys=True))
    if args.expect:
        expected = json.loads(args.expect.read_text(encoding="utf-8"))
        if result != expected:
            print("FAIL: result does not match expected output")
            return 1
        print("PASS: result matches expected output")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
