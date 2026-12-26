import sqlite3
import unittest
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

import lab


class GateTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        temp = TemporaryDirectory()
        cls.addClassCleanup(temp.cleanup)
        cls.root = Path(temp.name)
        cls.data = lab.build(cls.root)
        cls.cases = {c["name"]: c for c in cls.data["cases"]}

    def test_page_is_current(self):
        self.assertEqual(Path("docs/data.js").read_text(), lab.encode(self.data))

    def test_decisions(self):
        good = {"Clean", "Repeat delivery"}
        fixed = {"Masked loss", "Common loss", "Late arrival"}
        for name, case in self.cases.items():
            a, b, c = case["stages"]
            self.assertEqual(a["safe"], name in good, name)
            self.assertEqual(b["safe"], name in good | fixed, name)
            self.assertEqual(b, c)
            self.assertEqual(case["writes"], [2 if name == "Common loss" else int(name in fixed), 0])

    def test_diagnostics(self):
        for name, key, value in [
                ("Conflict", "conflict", "A04"), ("Wrong payload", "wrong", "A03"),
                ("Unexpected ID", "extra", "X03"), ("Masked loss", "missing", "A03"),
                ("Repeat delivery", "repeats", "A04")]:
            self.assertEqual(self.cases[name]["stages"][0]["stores"]["recovered"][key], [value])
        self.assertTrue(self.cases["Common loss"]["stages"][0]["equal"])
        self.assertTrue(self.cases["Masked loss"]["stages"][0]["baseline"])
        self.assertFalse(self.cases["Missing evidence"]["stages"][0]["evidence"])
        self.assertEqual(self.cases["Retention gap"]["stages"][0]["expired"], ["A03"])

    def test_cut(self):
        late = self.cases["Late arrival"]
        self.assertTrue(late["early"]["safe"])
        self.assertEqual(late["stages"][0]["stores"]["recovered"]["missing"], ["B06"])
        self.assertEqual(late["stages"][1]["stores"]["active"]["logical"], 14)

    def test_bad_journal_body(self):
        root = self.root / "bad"
        lab.initialize(root, "", lab.generate("Masked loss"))
        with closing(sqlite3.connect(root / "source.db")) as db, db:
            db.execute("UPDATE journal SET body='broken' WHERE id='A03'")
        result = lab.check(root, repair=True)
        self.assertFalse(result["evidence"])
        self.assertEqual(result["writes"], 0)

    def test_every_single_loss_and_repeat(self):
        for i, row in enumerate(lab.stream()):
            if row[1] > lab.CUT[row[0]]:
                continue
            for loss in (True, False):
                root = self.root / f"trial{i}-{loss}"
                pair = lab.generate("Clean")
                if loss:
                    pair[1].pop(i)
                else:
                    pair[1].append(row)
                lab.initialize(root, "", pair)
                self.assertEqual(lab.check(root)["safe"], not loss)

    def test_sweep(self):
        self.assertEqual(self.data["sweep"], dict(
            safe=40, unsafe=80, baseline_false_safe=59, equal_false_safe=20,
            safe_false_safe=0, baseline_false_block=20, equal_false_block=20,
            safe_false_block=0))
