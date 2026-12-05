"""Toy SAT scheduling experiment. All models see static graph features only."""
from collections import Counter, defaultdict, deque
import math
import random


def instance(length, seed):
    rng = random.Random(seed)
    labels = list(range(5 * length + 1))
    rng.shuffle(labels)
    core = [(labels[i], labels[i + 1]) for i in range(length)]
    decoys = []
    for i in range(length):
        u = labels[length + 1 + 4 * i:length + 5 + 4 * i]
        decoys.extend([(u[0], u[1]), (u[1], u[2]), (u[2], u[0]), (u[0], u[3])])
    edges = core + decoys
    rng.shuffle(edges)
    guard = len(labels)
    clauses = {tuple(sorted((-(u + 1), v + 1, sign * (guard + 1))))
               for u, v in edges for sign in (-1, 1)}
    return edges, set(core), labels[0], labels[length], guard, clauses


def features(edges):
    outgoing = Counter(u for u, _ in edges)
    incoming = Counter(v for _, v in edges)
    return {edge: (1, incoming[edge[0]], outgoing[edge[0]],
                   incoming[edge[1]], outgoing[edge[1]]) for edge in edges}


def score(weights, row):
    return sum(w * x for w, x in zip(weights, row))


def train():
    weights = [0.0] * 5
    for _ in range(30):
        for size in (8, 16, 24):
            edges, core, *_ = instance(size, size)
            for edge, row in features(edges).items():
                prediction = 1 / (1 + math.exp(-score(weights, row)))
                error = float(edge in core) - prediction
                for i, value in enumerate(row):
                    weights[i] += 0.05 * error * value
    return weights


def resolutions_until_conflict(order, source, sink, guard, clauses):
    graph = defaultdict(list)
    reached = {source}
    for count, (u, v) in enumerate(order, 1):
        for sign in (-1, 1):
            assert tuple(sorted((-(u + 1), v + 1, sign * (guard + 1)))) in clauses
        graph[u].append(v)
        queue = deque([v] if u in reached and v not in reached else [])
        while queue:
            w = queue.popleft()
            if w in reached:
                continue
            reached.add(w)
            queue.extend(graph[w])
        if sink in reached:
            return count
    raise AssertionError('Expected a conflict')


if __name__ == '__main__':
    weights = train()
    for size in (32, 128, 512):
        edges, _, source, sink, guard, clauses = instance(size, 1000 + size)
        rows = features(edges)
        ranked = sorted(edges, key=lambda edge: score(weights, rows[edge]), reverse=True)
        args = (source, sink, guard, clauses)
        print(size, len(edges), resolutions_until_conflict(edges, *args),
              resolutions_until_conflict(ranked, *args))
