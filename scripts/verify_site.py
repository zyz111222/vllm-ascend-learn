"""Static offline site integrity, link, shell, and sanitization verifier. Python 3.10+."""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

REPO = Path(__file__).resolve().parent.parent
SITE_SHELL = REPO / "shared" / "site-shell.js"
GUIDES_HTML = REPO / "guides" / "index.html"

SKIP_SCHEMES = ("http://", "https://", "mailto:", "javascript:", "data:", "tel:")

SANITIZE_RULES = [
    ("internal_ip", re.compile(r"\b(?:10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])|192\.168|141\.3)\.\d{1,3}\.\d{1,3}\b")),
    ("harbor_internal", re.compile(r"harbor\.computing\.lab", re.I)),
    ("huawei_wiki", re.compile(r"wiki\.huawei\.com", re.I)),
    ("employee_id", re.compile(r"\bz00\d{6}\b", re.I)),
    ("local_win_path", re.compile(r"[dD]:\\zyz\\", re.I)),
    ("local_home_path", re.compile(r"/home/z00\d+", re.I)),
]


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.scripts = []
        self.guides = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag in ("a", "link", "area") and d.get("href") is not None:
            self.refs.append((tag, "href", d["href"]))
        if tag in ("img", "script", "iframe", "source", "embed") and d.get("src") is not None:
            self.refs.append((tag, "src", d["src"]))
        if tag == "script":
            self.scripts.append(d)
        if "data-guide" in d:
            self.guides.append(d["data-guide"])


def extract_site_paths():
    text = SITE_SHELL.read_text(encoding="utf-8")
    m = re.search(r"var\s+SITE_GROUPS\s*=\s*\[(.*?)\n\s*\];", text, re.S)
    assert m, "SITE_GROUPS not found in shared/site-shell.js"
    return re.findall(r'["\']?path["\']?\s*:\s*"([^"]+)"', m.group(1))


def expected_root(rel_posix):
    depth = rel_posix.count("/")
    return "../" * depth


def verify():
    errors = []

    if (REPO / "study").exists():
        errors.append("Legacy directory study/ still exists (must be removed after migration).")

    # 1. SITE_GROUPS vs actual HTML files
    nav_paths = extract_site_paths()
    nav_set = set(nav_paths)
    if len(nav_paths) != len(nav_set):
        errors.append("Duplicate paths found in SITE_GROUPS.")

    html_files = sorted(
        p.relative_to(REPO).as_posix()
        for p in REPO.rglob("*.html")
        if ".git" not in p.parts
    )
    html_set = set(html_files)

    for p in nav_paths:
        if not (REPO / p).is_file():
            errors.append(f"SITE_GROUPS path missing on disk: {p}")

    unlisted = sorted(html_set - nav_set)
    for p in unlisted:
        errors.append(f"HTML file not listed in SITE_GROUPS: {p}")

    # 2. Check every HTML file: links, images, site-shell bindings, offline rules
    total_links = 0
    for rel in html_files:
        fpath = REPO / rel
        text = fpath.read_text(encoding="utf-8")
        parser = LinkParser()
        parser.feed(text)

        # Offline constraints
        if re.search(r'type\s*=\s*["\']module["\']', text, re.I):
            errors.append(f"Forbidden type=\"module\" in {rel}")
        if re.search(r"\bfetch\s*\(", text):
            errors.append(f"Forbidden fetch() in {rel}")

        # Verify site-shell.js binding
        shell_scripts = [s for s in parser.scripts if "site-shell.js" in (s.get("src") or "")]
        if len(shell_scripts) != 1:
            errors.append(f"{rel}: expected 1 site-shell.js tag, found {len(shell_scripts)}")
        else:
            sc = shell_scripts[0]
            exp_root = expected_root(rel)
            got_root = sc.get("data-root")
            got_page = sc.get("data-page")
            if got_root != exp_root:
                errors.append(f"{rel}: data-root={got_root!r}, expected {exp_root!r}")
            if got_page != rel:
                errors.append(f"{rel}: data-page={got_page!r}, expected {rel!r}")

        # Verify local href / src targets
        for tag, attr, val in parser.refs:
            raw = val.strip()
            if not raw or raw.startswith("#") or raw.startswith(SKIP_SCHEMES):
                continue
            clean = raw.split("#", 1)[0].split("?", 1)[0]
            if not clean:
                continue
            total_links += 1
            target = (fpath.parent / clean).resolve()
            if not target.exists():
                errors.append(f"Broken {tag}[{attr}] in {rel}: {val}")
            else:
                try:
                    target.relative_to(REPO.resolve())
                except ValueError:
                    errors.append(f"External-escape {tag}[{attr}] in {rel}: {val}")

    # 3. Check JS files in shared/ for offline constraints
    for js in sorted((REPO / "shared").glob("*.js")):
        txt = js.read_text(encoding="utf-8")
        if re.search(r"\bfetch\s*\(", txt):
            errors.append(f"Forbidden fetch() in shared/{js.name}")
        if re.search(r"\bimport\s+.*from\s+['\"]", txt):
            errors.append(f"Forbidden ES module import in shared/{js.name}")

    # 4. Check 41 data-guide entries in guides/index.html
    if GUIDES_HTML.is_file():
        gp = LinkParser()
        gp.feed(GUIDES_HTML.read_text(encoding="utf-8"))
        if len(gp.guides) != 41:
            errors.append(f"guides/index.html: expected 41 data-guide entries, found {len(gp.guides)}")
    else:
        errors.append("Missing guides/index.html")

    # 5. Sanitization scan on all new/modified surfaces
    scan_targets = [REPO / "index.html", REPO / "README.md", REPO / "prs" / "index.html"]
    for sub in ("guides", "dsv41", "methodology", "shared"):
        d = REPO / sub
        if d.exists():
            scan_targets.extend(sorted(p for p in d.rglob("*") if p.is_file() and p.suffix.lower() in (".html", ".js", ".css", ".md", ".svg")))

    for fp in scan_targets:
        if not fp.is_file():
            continue
        txt = fp.read_text(encoding="utf-8", errors="ignore")
        rel = fp.relative_to(REPO).as_posix()
        for rule_name, rx in SANITIZE_RULES:
            m = rx.search(txt)
            if m:
                errors.append(f"Sanitization violation ({rule_name}) in {rel}: {m.group(0)!r}")

    if errors:
        print(f"FAIL ({len(errors)} issues):")
        for err in errors:
            print("  -", err)
        sys.exit(1)

    print(
        f"OK verify_site: {len(html_files)} HTML pages (all in SITE_GROUPS), "
        f"{total_links} local links/assets verified, 41 guides, 0 offline violations, 0 sanitization leaks."
    )


if __name__ == "__main__":
    verify()
