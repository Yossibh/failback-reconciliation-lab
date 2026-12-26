# Saturday Tech Lab 03 · Can you prove it is safe to fail back to a recovered data replica?

Switching a reader back takes a routing decision. Proving that it will see every committed reading takes independent evidence. What if both copies are missing the same reading?

**Try Masked loss first.** Each database reports 14 rows and a latest event minute of 15. Find A03, then click **Repair & verify**. Recovered now has 15 raw rows and exactly 14 logical events. Click **Replay again** to see why the second pass adds zero rows.

## Run locally

Use Python 3.12 with SQLite 3.37+ from the project root. No packages, credentials, subscriptions or external services are needed.

```sh
python3 lab.py
```

This creates separate disk databases in a fresh temporary directory, prints the results, regenerates [the demo dataset](docs/data.js) and removes the temporary databases. To inspect the recovered files after replay, run this optional example once with a new directory name.

```sh
python3 -c "import lab; lab.experiment(lab.Path('inspection'), 'Masked loss')"
```

For the demo, run `python3 -m http.server 8765 --bind 127.0.0.1` and visit [the local page](http://127.0.0.1:8765/docs/). Stop with Ctrl+C. All assets are relative to docs/ for GitHub Pages. The controls select recorded snapshots, so no server-side code runs on click.

Run `python3 -m unittest -v` **before regenerating** to catch stale snapshots. CI also regenerates the dataset and checks the diff.

## What counts as proof?

```text
Synthetic producer ──┬── source.db    (manifest + replay bodies) ──┐
                     ├── active.db    (raw → canonical) ───────────┤
                     └── recovered.db (raw → canonical) ───────────┤
                                                                  ▼
                                              compare → repair → recheck
```

1. Freeze all writers. A **cut** specifies an inclusive watermark (last committed position) for each logical partition. Here A01–A08 and B01–B06 are in scope. A09 and B07 exist in the named scenarios but are outside the query. Positions are contiguous by construction. Only two partitions are accepted.
2. A **stable ID** binds the producer partition and position, independent of transport. The expected SHA-256 covers compact JSON of partition, sequence, ID, event minute and synthetic motor reading, in that order. The separate source database keeps the manifest even when a replay body expires. Validate slot coverage, ID format and available bodies. Treat absent evidence as a refusal to certify.
3. Compare both persisted stores to that manifest. The baseline compares raw count and maximum event minute between stores. A stronger baseline compares the complete sorted raw multisets. The reader uses `SELECT DISTINCT * FROM raw`, so exact repeats collapse but conflicting versions remain visible. Require zero missing IDs, unexpected IDs, mismatched digests and multiple versions per ID in each logical query.
4. For each eligible store, insert missing IDs only if all needed bodies are available and no conflicting, wrong or unexpected rows need investigation. The insert checks for prior existence. Reopen both databases and verify. **Idempotence** means a repeated repair leaves the same result. The simulation never changes routing.

## Recorded outcomes

| Case | Evidence before | Inserts, then retry | Decision after |
|---|---|---:|---|
| Masked loss | A03 absent, A04 twice | 1, 0 | Safe for cut |
| Common loss | B02 absent in both | 2, 0 | Safe for cut |
| Late arrival | Earlier B05 cut passed, B06 missing at expanded cut | 1, 0 | Safe for cut |
| Retention gap | A03 missing and body expired | 0, 0 | Block |
| Conflict | A04 has two values | 0, 0 | Block |
| Unexpected ID | X03 also claims A03’s position | 0, 0 | Block |
| Wrong payload | A03 reading altered | 0, 0 | Block |
| Missing evidence | Manifest lacks B02 | 0, 0 | Block |
| Repeat delivery | A04 twice, identical | 0, 0 | Safe for cut |
| Clean | All 14 match | 0, 0 | Safe for cut |

B06 has event minute 2 even though B05 has minute 10. A check that only requests event times above 10 would skip it. Both replicas still report maximum minute 15. The earlier proof stays valid only for its smaller prefix.

### Seeded sweep

Seed 7331 chooses positions in 20 trials each of clean, identical repeat, replacement by another row, shared deletion, payload mutation and single deletion. Ground truth compares the injected full tuples as sets against pristine generator output **before** SQLite verification. The sweep assumes complete evidence. Named cases separately test evidence failures.

| Rule | False approvals / 80 unsafe | False blocks / 40 safe |
|---|---:|---:|
| Count and maximum minute | 59 | 20 |
| Exact raw equality | 20 | 20 |
| Manifest gate | 0 | 0 |

One replacement removed the maximum timestamp, exposing the loss to the baseline. Exact equality missed every shared deletion. Both baselines rejected every harmless repeat. This balanced experiment estimates no real-world failure rates.

## Limits and design choices

This AI-assisted synthetic lab measures local SQLite behavior only. It neither emulates Azure nor measures Azure guarantees. The journal is logically independent but shares the same disk. The cut and manifest are trusted inputs. Hashing cannot prove the producer recorded every real event or protect against a rewritten authority. A missing database or query error stops execution without approval. Expired bodies block required replay even when the other store has a copy.

Full scans, in-memory sets and query-time deduplication favor clarity over throughput. A raw-count consumer would need a different policy. There is no distributed snapshot, write fencing, cross-store transaction, conflict resolution, traffic test or recovery-time benchmark. New events and in-flight work require another cut and a coordinated handoff. A safe label applies only to these logical results.

## Engineering context

- [Azure Data Explorer multi-region disaster recovery](https://learn.microsoft.com/en-us/azure/data-explorer/business-continuity-create-solution) motivates the two stores.
- [Event Hubs federation](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-federation-patterns) explains why independent hubs can assign different offsets to the same event.
- [Failover and failback](https://learn.microsoft.com/en-us/azure/reliability/concept-failover-failback) covers integrity, duplicates and conflicts.
- [Event Hubs features](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features) covers finite retention and Capture for archiving. The local journal models available evidence only.
- [Azure Data Explorer duplicates](https://learn.microsoft.com/en-us/azure/data-explorer/dealing-with-duplicates) discusses query-time deduplication. This experiment deliberately keeps conflicting versions visible.

[MIT license](LICENSE)
