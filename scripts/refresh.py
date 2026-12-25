"""Rebuild the offline indexes from public upstream Git objects. Python 3.10+."""
import json
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "data"
GUIDES_HTML = REPO / "guides" / "index.html"
MODEL = "vllm_ascend/models/deepseek_v41/"
GUIDES = "docs/source/user_guide/feature_guide/"
# Pinned commits, including the peeled commit for annotated tags.
REFS = {
    "v0.27.1rc1": "3b318862",
    "releases/v0.27.1rc": "0ce12444",
    "v0.28.0.rc1": "96df6231",
    "v0.29.0.rc1": "b3d3bb68",
    "v0.30.0rc1": "5f828ad6",
    "v0.30.0rc2": "8fde6d4e",
    "releases/v0.30.0rc2": "7d825229",
    "v0.30.0": "c09d3e20",
    "v0.30.0.post1": "dd74d990",
    "v0.30.0.post2": "ac653d27",
    "releases/v0.30.0": "c8022654",
    "v0.31.0rc1": "5e40bc72",
    "releases/v0.31.0rc": "c40e8db1",
    "v0.32.0rc1": "24487f4f",
    "releases/v0.32.0rc": "341ff58b",
    "releases/v0.33.0rc": "622734e3",
    "v0.34.0rc1": "f76408ca",
    "0.34 分支 · 12/23": "d10a1ff4",
    "releases/v0.34.0": "cb6b874f",
    "v0.35.0rc1": "4ec48886",
    "0.35 分支 · 12/23": "896dcd13",
    "releases/v0.35.0rc": "d008b584",
    "main · 12/23": "b2a5e624",
    "main": "f6965d01",
}


def git(repo, *args):
    return subprocess.check_output(["git", "-C", repo, *args], encoding="utf-8").strip()


def snapshot(repo, name, rev):
    sha, date = git(repo, "show", "-s", "--format=%H %as", rev).split()
    tree = git(repo, "ls-tree", "-r", sha, "--", "vllm_ascend")
    files = {}
    for row in tree.splitlines():
        meta, path = row.split("\t", 1)
        if path.startswith(MODEL) or re.search(
            r"dsa_v41|dsv41|deepseek_v41|swa_bounded_replay|/ascend_store/(pool_scheduler|kv_transfer)\.py$", path
        ):
            files[path] = meta.split()[2]
    return dict(name=name, sha=sha, date=date, files=files)


def export(name, data):
    OUT.mkdir(parents=True, exist_ok=True)
    encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    (OUT / (name + ".js")).write_text("window." + name + "=" + encoded + ";\n", encoding="utf-8")


def main(source, history):
    versions = [snapshot(source, name, rev) for name, rev in REFS.items()]
    sha = versions[-1]["sha"]
    guides = git(source, "ls-tree", "-r", "--name-only", sha, "--", GUIDES)
    topics = [p[len(GUIDES):-3] for p in guides.splitlines() if p.endswith(".md") and p != GUIDES + "index.md"]
    log = git(history, "log", "--first-parent", "--format=%H%x09%as%x09%an%x09%s", sha)
    rows = []
    for entry in log.split("\n"):
        commit, date, author, title = entry.split("\t", 3)
        rows.append([commit, date, author if "@" not in author else "—", title])
    if not rows[-1][0].startswith("eb28342"):
        raise ValueError("Incomplete upstream main history")
    export("versions", versions)
    export("historyRows", rows)
    print(len(rows), "commits,", len(versions), "snapshots,", len(topics), "guides")
    links = GUIDES_HTML.read_text(encoding="utf-8")
    assert sorted(re.findall(r'data-guide="([^"]+)"', links)) == sorted(topics), "Update guide coverage"


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[-1])
