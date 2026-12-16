"""Replay aggregate listing holds. Usage: python replay.py example.json"""
import json
import sys
from pathlib import Path


def replay(hours, opening_pending=0):
    if type(opening_pending) is not int or opening_pending < 0:
        raise ValueError("opening_pending must be a nonnegative integer")
    if not hours:
        raise ValueError("Supply consecutive intervals through cutoff")
    pending = opening_pending
    history = []
    for expected, row in enumerate(hours, 1):
        if row.get("interval") != expected:
            raise ValueError("Intervals must start at one and be consecutive")
        for key in ("submitted", "held", "slots"):
            if type(row.get(key)) is not int or row[key] < 0:
                raise ValueError(f"Missing or invalid {key} in interval {expected}")
        if row["held"] > row["submitted"]:
            raise ValueError("Held revisions cannot exceed submissions")
        available = pending + row["held"]
        reviewed = min(available, row["slots"])
        pending = available - reviewed
        history.append({"interval": expected, "reviewed": reviewed,
                        "idle_slots": row["slots"] - reviewed, "pending": pending})
    return history


if __name__ == "__main__":
    sample = json.loads(Path(sys.argv[1]).read_text())
    print(json.dumps(replay(sample["intervals"], sample["opening_pending"]), indent=2))
