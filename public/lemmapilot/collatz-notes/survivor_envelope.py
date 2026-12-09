"""Locate the least surviving start through each resolved cutoff."""
import json
import sys


def first_descent(start, cap):
    current = start
    for step in range(1, cap + 1):
        current = (3 * current + 1) // 2 if current % 2 else current // 2
        if current < start:
            return step
    return None


def envelope(limit, cap):
    record = 0
    records = []
    for start in range(2, limit + 1):
        steps = first_descent(start, cap)
        if steps is None:
            raise RuntimeError(f"Increase the cap to resolve start {start}")
        if steps > record:
            records.append({"start": start, "first_descent": steps,
                            "first_depth": record, "last_depth": steps - 1})
            record = steps
    return {"limit": limit, "cap": cap, "records": records,
            "first_depth_excluding_full_interval": record}


if __name__ == "__main__":
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else 5_000_000
    if limit < 2:
        raise ValueError("limit must be at least 2")
    print(json.dumps(envelope(limit, 10_000), indent=2))
