#!/usr/bin/env python3
"""Deterministic SKU readiness check for the MarketplaceBeta worked example."""

import json
import sys
from pathlib import Path


def audit(payload):
    fee_rate = float(payload["agentic_channel_fee_rate"])
    floor = float(payload["minimum_contribution_margin_pct"])
    rows = []
    for sku in payload["skus"]:
        fee = float(sku["price"]) * fee_rate
        contribution = float(sku["price"]) - sum(
            float(sku[key])
            for key in (
                "cogs",
                "fulfillment",
                "base_channel_fees",
                "ad_reserve",
                "returns_reserve",
            )
        ) - fee
        margin = 100 * contribution / float(sku["price"])
        flags = []
        if margin < floor:
            flags.append("below_margin_floor")
        if sku["storefront_compare_at"] != sku["feed_compare_at"]:
            flags.append("compare_at_mismatch")
        if sku["store_inventory"] != sku["feed_inventory"]:
            flags.append("inventory_mismatch")
        if not sku["required_attributes_complete"]:
            flags.append("required_attributes_incomplete")
        rows.append(
            {
                "sku": sku["sku"],
                "agentic_fee": round(fee, 2),
                "contribution": round(contribution, 2),
                "contribution_margin_pct": round(margin, 2),
                "flags": flags,
            }
        )
    return {
        "currency": payload["currency"],
        "minimum_contribution_margin_pct": floor,
        "skus_checked": len(rows),
        "skus_flagged": sum(bool(row["flags"]) for row in rows),
        "results": rows,
    }


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("usage: readiness.py operator-input.json")
    data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    print(json.dumps(audit(data), indent=2, sort_keys=True))
