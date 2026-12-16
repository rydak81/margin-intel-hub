"""Run beside replay.py with Python 3. Supply the original worksheet as an argument."""
import itertools
import sqlite3
import sys
from collections import Counter
from pathlib import Path
from replay import replay

worksheet = Path(sys.argv[1]).read_text()
counts = Counter()
with sqlite3.connect(":memory:") as db:
    for holds in itertools.product(range(9), repeat=4):
        if sum(holds) != 8:
            continue
        query = worksheet
        intervals = []
        for hour, held in enumerate(holds, 1):
            original = f"('steady',{hour},10,2,2)"
            assert query.count(original) == 1
            query = query.replace(original, f"('steady',{hour},10,{held},2)")
            intervals.append(dict(interval=hour, submitted=10, held=held, slots=2))
        expected = [row[7] for row in db.execute(query) if row[0] == "steady"]
        actual = [row["pending"] for row in replay(intervals)]
        assert actual == expected, holds
        counts[actual[-1]] += 1
assert sum(counts.values()) == 165
print(dict(sorted(counts.items())))
