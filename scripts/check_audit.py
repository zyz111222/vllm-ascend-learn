"""Offline audit invariants for the 2026-12-24 snapshot. Run with Python 3.10+."""
from collections import Counter
import json
from pathlib import Path
import re

REPO = Path(__file__).resolve().parent.parent
DATA = REPO / "data"
PLAYBOOK = REPO / "shared" / "dsv41-playbook.js"


def load(name):
    js = (DATA / (name + ".js")).read_text(encoding="utf8")
    return json.loads(js.split("=", 1)[1].strip()[:-1])


def check():
    snap = load("auditRows")
    rows = snap["rows"]
    cards = load("mechanisms")
    curated = {p for m in cards for p in m[3]}
    # Each group has one primary direction or is a guard/exclusion.
    planner = PLAYBOOK.read_text(encoding="utf8")
    groups = re.findall(r"ids:\[([\d,]+)\]", planner)
    assert len(groups) == 9
    assert Counter(int(n) for group in groups for n in group.split(",")) == Counter(m[3][0] for m in cards)
    assert all(int(n) in curated for pair in re.findall(r"refs:\[([\d,]+)\]", planner) for n in pair.split(","))
    pins = snap["pins"]
    refs = {v["name"]: v["sha"] for v in load("versions") if "12/23" not in v["name"]}
    assert pins == refs and len(pins) == 21
    assert len(rows) == len({r["sha"] for r in rows}) == 9521
    assert all(r["refs"] and set(r["refs"]) <= pins.keys() for r in rows)
    history = load("historyRows")
    assert len(history) == 8436 and history[0][0] == pins["main"]
    assert {r[0] for r in history} <= {r["sha"] for r in rows if "main" in r["refs"]}
    direct = [r for r in rows if r["hits"] and "关联模块" not in r["hits"]]
    assert all(len(m) == 6 and m[3] and len(m[3]) == len(set(m[3])) for m in cards)
    assert curated <= {r["pr"] for r in rows} and 0 not in curated
    missing = {r["pr"] for r in direct} - curated
    assert not missing, sorted(missing)
    title = [r for r in direct if "标题" in r["hits"] and "main" in r["refs"]]
    perf = [r for r in direct if re.search(r"\[perf", r["title"], re.I)]
    assert len(title) == 174 and len(direct) == 642 and len(curated) == 712 and len(cards) == 87
    assert sum("main" not in r["refs"] for r in direct) == 170
    assert snap["blobs"] == 11839
    pr = {r["pr"]: r for r in rows}
    ordered = [r["pr"] for r in rows if "main" in r["refs"]]
    for start, revert, end in [(22187, 22637, 22673), (16544, 16905, 16925),
                               (21660, 22938, 21442), (17579, 23274, 23316), (21727, 22964, 23017)]:
        assert ordered.index(start) > ordered.index(revert) > ordered.index(end)
        assert "revert" in pr[revert]["title"].lower()
        assert {start, revert, end} <= curated
    for p in (20518, 20519, 21026):
        assert "v0.32.0rc1" in pr[p]["refs"] and "main" not in pr[p]["refs"]
    for backport, main in [(27325, 27513), (27531, 27408)]:
        assert "v0.35.0rc1" in pr[backport]["refs"] and "main" not in pr[backport]["refs"]
        assert pr[main]["refs"] == ["main"]
    assert all(pr[n]["refs"] == ["main"] for n in (26531, 25751))
    pending = load("proposals")
    assert len({p[0] for p in pending}) == len(pending)
    assert not curated.intersection(p[0] for p in pending)
    assert any(p[0] == 23855 and p[2] == "open" for p in pending)
    print("OK", len(direct), "direct,", len(title), "main titles,", len(perf), "performance titles,",
          len(curated), "PRs,", len(cards), "groups. Unmerged", Counter(p[2] for p in pending))


if __name__ == "__main__":
    check()
