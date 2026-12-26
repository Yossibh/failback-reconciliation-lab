"""Offline failback experiment. Each run owns a new directory."""
import hashlib
import json
import random
import sqlite3
from collections import Counter
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

CUT = {"A": 8, "B": 6}
CASES = {
    "Masked loss": "Recovered lost A03 and received A04 twice. Compare its raw count with its distinct rows.",
    "Common loss": "Both stores missed B02. Even exact agreement between the stores misses this loss.",
    "Late arrival": "B06 was appended after B05 but carries event minute 2. The earlier cut ended at B05. Extend it to B06 and check again.",
    "Retention gap": "The manifest proves A03 is missing, but its replay body expired. Neither replica is a repair authority.",
    "Conflict": "Two versions of A04 disagree. Never pick a winner by arrival order.",
    "Unexpected ID": "X03 claims slot A03 alongside the real event. Investigate the producer.",
    "Wrong payload": "A03 has the right ID and time but the wrong reading.",
    "Missing evidence": "The manifest lost B02. Agreement cannot establish completeness.",
    "Repeat delivery": "Identical copies survive in raw storage. The reader collapses exact repeats.",
    "Clean": "Each store contains every expected event once."
}


def stream():
    for p, end in CUT.items():
        for n in range(1, end + 2):
            minute = {("B", 6): 2, ("B", 7): 18}.get((p, n), n * 2 - (p == "A"))
            yield p, n, f"{p}{n:02}", minute, f"rpm={700 + n * 13 + ord(p)}"


def digest(row):
    return hashlib.sha256(json.dumps(row, separators=(",", ":")).encode()).hexdigest()


def generate(case):
    active, recovered = list(stream()), list(stream())
    if case in ("Masked loss", "Retention gap"):
        recovered.pop(2)
    if case in ("Masked loss", "Repeat delivery"):
        recovered.append(active[3])
    if case == "Common loss":
        for rows in (active, recovered):
            rows.pop(10)
    if case == "Late arrival":
        recovered.pop(14)
    if case == "Conflict":
        recovered.append((*active[3][:4], "rpm=0"))
    if case == "Wrong payload":
        recovered[2] = (*active[2][:4], "rpm=0")
    if case == "Unexpected ID":
        recovered.append(("A", 3, "X03", 5, "rpm=777"))
    return active, recovered


def initialize(root, case, stores):
    root.mkdir()
    with closing(sqlite3.connect(root / "source.db")) as db, db:
        db.execute("CREATE TABLE journal(p,seq,id PRIMARY KEY,minute,body,sha)")
        db.executemany("INSERT INTO journal VALUES(?,?,?,?,?,?)",
                       [(*r, digest(r)) for r in stream()])
        if case == "Retention gap":
            db.execute("UPDATE journal SET body=NULL WHERE id='A03'")
        if case == "Missing evidence":
            db.execute("DELETE FROM journal WHERE id='B02'")
    for name, rows in zip(("active", "recovered"), stores):
        with closing(sqlite3.connect(root / (name + ".db"))) as db, db:
            db.execute("CREATE TABLE raw(p TEXT NOT NULL CHECK(p IN ('A','B')),seq INTEGER NOT NULL CHECK(seq>0),id TEXT NOT NULL,minute INTEGER NOT NULL,body TEXT NOT NULL) STRICT")
            db.execute("CREATE VIEW canonical AS SELECT DISTINCT * FROM raw")
            db.executemany("INSERT INTO raw VALUES(?,?,?,?,?)", rows)


# Fixed two-partition schema. All writers are stopped during verification.
BOUND = " WHERE (p='A' AND seq<=?) OR (p='B' AND seq<=?)"


def check(root, cut=CUT, repair=False):
    args = cut["A"], cut["B"]
    slots = {(p, i) for p in cut for i in range(1, cut[p]+1)}
    with closing(sqlite3.connect(root / "source.db")) as db:
        journal = db.execute("SELECT * FROM journal" + BOUND, args).fetchall()
    expected = {r[2]: r[-1] for r in journal}
    rows = {r[2]: r[:-1] for r in journal if r[4] is not None}
    valid = (len(expected) == len(slots) and
             {(r[0], r[1]) for r in journal} == slots and
             all(r[2] == f"{r[0]}{r[1]:02}" and r[-1] for r in journal) and
             all(digest(r) == expected[k] for k, r in rows.items()))
    result = dict(cut=cut, evidence=bool(valid), safe=bool(valid), writes=0,
                  expired=sorted(expected.keys()-rows.keys()), stores={})
    signatures = []
    for name in ("active", "recovered"):
        with closing(sqlite3.connect(root / (name+".db"))) as db, db:
            raw = db.execute("SELECT * FROM raw" + BOUND, args).fetchall()
            logical = set(db.execute("SELECT * FROM canonical" + BOUND, args))
            signatures.append(sorted(raw))
            ids = Counter(r[2] for r in logical)
            missing = sorted(expected.keys()-ids.keys())
            extra = sorted(ids.keys()-expected.keys())
            wrong = sorted({r[2] for r in logical if r[2] in expected
                            and digest(r) != expected[r[2]]})
            conflict = sorted(k for k in ids if ids[k] > 1)
            repeats = sorted(r[2] for r, count in Counter(raw).items() if count > 1)
            result["stores"][name] = dict(raw=len(raw), logical=len(logical),
                                          latest=max((r[3] for r in raw), default=None),
                                          missing=missing, extra=extra, wrong=wrong,
                                          conflict=conflict, repeats=repeats)
            if missing or extra or wrong or conflict:
                result["safe"] = False
            if repair and valid and not (extra or wrong or conflict) and rows.keys() >= set(missing):
                for key in missing:
                    cursor = db.execute(
                        "INSERT INTO raw SELECT ?,?,?,?,? WHERE NOT EXISTS "
                        "(SELECT 1 FROM raw WHERE id=?)", (*rows[key], key))
                    result["writes"] += cursor.rowcount
    a, b = result["stores"].values()
    result["baseline"] = (a["raw"], a["latest"]) == (b["raw"], b["latest"])
    result["equal"] = signatures[0] == signatures[1]
    return result


def experiment(root, case):
    initialize(root, case, generate(case))
    early = check(root, {"A": 8, "B": 5}) if case == "Late arrival" else None
    stages = [check(root)]
    writes = []
    for _ in range(2):
        writes.append(check(root, repair=True)["writes"])
        stages.append(check(root))
    assert stages[1] == stages[2] and writes[1] == 0
    return dict(name=case, note=CASES[case], stages=stages, writes=writes, early=early)


def sweep(root):
    rng = random.Random(7331)
    truth = {r for r in stream() if r[1] <= CUT[r[0]]}
    counts = Counter()
    for i in range(120):
        pair = [sorted(truth), sorted(truth)]
        a, b = pair
        j = rng.randrange(len(b))
        k = (j + rng.randrange(1, len(b))) % len(b)
        mode = i % 6
        if mode == 1:
            b.append(b[k])
        elif mode == 2:
            b[j] = b[k]
        elif mode == 3:
            a.pop(j)
            b.pop(j)
        elif mode == 4:
            b[j] = (*b[j][:4], "rpm=-1")
        elif mode == 5:
            b.pop(j)
        good = all(set(store) == truth for store in pair)
        path = root / str(i)
        initialize(path, "", pair)
        report = check(path)
        counts["safe" if good else "unsafe"] += 1
        for method in ("baseline", "equal", "safe"):
            counts[method+"_false_safe"] += int(report[method] and not good)
            counts[method+"_false_block"] += int(not report[method] and good)
        assert report["safe"] == good
    return dict(counts)


def build(root):
    return dict(cases=[experiment(root / c, c) for c in CASES],
                sweep=sweep(root), source=[[*r, digest(r)] for r in stream()
                                           if r[1] <= CUT[r[0]]])


def encode(data):
    return "const lab = " + json.dumps(data, indent=2) + ";\n"


if __name__ == "__main__":
    with TemporaryDirectory() as temp:
        data = build(Path(temp))
        Path(__file__).with_name("docs").joinpath("data.js").write_text(encode(data))
        for c in data["cases"]:
            before, after, _ = c["stages"]
            print(c["name"], "count/time", before["baseline"], "equal", before["equal"],
                  "gate", before["safe"], "->", after["safe"], "writes", c["writes"])
        print(data["sweep"])
