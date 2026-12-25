"""Audit DSV4.1 changes across pinned main/release trees. Python 3.10+."""
import collections
import re
import subprocess
import sys

from refresh import REFS, export


def git(*args):
    return subprocess.check_output(["git", "-C", sys.argv[1], "--no-lazy-fetch", *args])


def match(rx, value):
    return bool(re.search(rx, value, re.I))


model = r"(?:(?:deep[\s_-]*seek|dsa?|ds)[\s_/-]*v?4[._-]?1(?!\d)|\bv4[._]1\b|v41(?:flash|for|model|attention|decoder|indexer))"
special = r"engram|swa[_ -]bounded[_ -]replay|bounded[_ -]swa|decoder_replay_layers|packed_cache_slot_mapping|paged_mqa_rows"
related = r"dspark|deep[_ -]?select|mega[_ -]?(?:moe|mhc|gate)|\bq(?:s)?li\b|flashmla|sparseflashmla|eplb|m[hH]c[_ -]|hisparse|deep[_ -]?gemm|swa replay"
pattern = re.compile(model + "|" + special, re.I)
pins = {k: git("rev-parse", v + "^{commit}").decode().strip()
        for k, v in REFS.items() if "12/23" not in k}
reach = {k: set(git("rev-list", v).decode().splitlines()) for k, v in pins.items()}
history = git("log", "--no-renames", "--raw", "--no-abbrev", "--format=%x1e%H%x00%cs%x00%s%x00%b%x00", *pins.values()).decode("utf8", "replace")
records = []
blobs = set()
for raw in history.split("\x1e")[1:]:
    sha, date, title, body, patch = raw.split("\0", 4)
    paths, changes = [], []
    for line in patch.splitlines():
        if not line.startswith(":"):
            continue
        meta, path = line.split("\t", 1)
        paths.append(path)
        if date >= "2026-08-15" and re.search(r"^(vllm_ascend|csrc)/.*\.(py|cpp|cc|h|hpp|c|pyi|cu|inl)$", path):
            a, b = meta.split()[2:4]
            blobs.update([a, b])
            changes.append((a, b, path))
    records.append((sha, date, title, body, paths, changes))
assert {r[0] for r in records} == set.union(*reach.values())
zero = "0" * 40
blobs.discard(zero)
# Compare multisets of matching lines. Fail closed on an incomplete blob cache.
content = {zero: collections.Counter()}
raw = subprocess.check_output(
    ["git", "-C", sys.argv[1], "--no-lazy-fetch", "cat-file", "--batch"],
    input=("\n".join(sorted(blobs)) + "\n").encode())
pos = 0
for oid in sorted(blobs):
    end = raw.index(b"\n", pos)
    parts = raw[pos:end].split()
    assert parts[1] == b"blob", parts
    pos = end + 1 + int(parts[2])
    data = raw[end + 1:pos].lower()
    if not any(k in data for k in (b"41", b"4.1", b"4_1", b"4-1", b"engram", b"replay", b"packed_cache_slot_mapping", b"paged_mqa_rows")):
        pos += 1
        continue
    content[oid] = collections.Counter(s.strip() for s in raw[end + 1:pos].decode("utf8", "replace").splitlines() if pattern.search(s))
    pos += 1
del raw
print("commit/blob", len(records), len(blobs))
rows = []
for sha, date, title, body, paths, changes in records:
    changed = [p for a, b, p in changes if content.get(a, content[zero]) != content.get(b, content[zero])]
    direct = [p for p in paths if pattern.search(p)]
    signals = []
    if pattern.search(title): signals.append("标题")
    if direct: signals.append("路径")
    if changed: signals.append("代码行")
    if pattern.search(body): signals.append("正文")
    ids = re.findall(r"\(#(\d+)\)", title)
    pr = int(ids[-1]) if ids else 0
    if not signals and match(related, title + " " + " ".join(paths)): signals.append("关联模块")
    branches = [k for k in pins if sha in reach[k]]
    rows.append(dict(sha=sha, date=date, title=title, pr=pr, hits=signals, paths=list(dict.fromkeys(direct + changed)), refs=branches))

assert len({r["sha"] for r in rows}) == len(rows)
export("auditRows", dict(pins=pins, blobs=len(blobs), rows=rows))
