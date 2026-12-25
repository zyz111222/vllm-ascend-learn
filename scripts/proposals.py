"""Run with authenticated GitHub CLI to refresh unmerged DSV4.1 proposals."""
import collections
import json
import subprocess as sp
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "data" / "proposals.js"

q = 'repo:vllm-project/vllm-ascend is:pr is:unmerged in:title "DeepSeek-V4.1" OR "DSV4.1" OR DSV41 OR engram'
data = {}
for i in range(1, 11):
    out = sp.check_output([
        "gh", "api", "-X", "GET", "search/issues",
        "-f", "q=" + q, "-f", "per_page=100", "-f", "page=" + str(i),
        "--jq", "[.total_count,.incomplete_results,[.items[]|[.number,.title,.state,.created_at[:10]]]]",
    ])
    n, inc, ls = json.loads(out)
    assert not inc and n <= 1000
    for x in ls:
        data[x[0]] = x
    if i * 100 >= n:
        break
print(n, len(data), collections.Counter(x[2] for x in data.values()))
assert len(data) == n
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text("window.proposals=" + json.dumps(list(data.values()), ensure_ascii=False) + ";\n", encoding="utf-8")
