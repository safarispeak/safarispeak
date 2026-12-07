#!/usr/bin/env python3
"""Replace the placeholder domain in every page, the sitemap and robots.txt.
Usage:  python3 set-domain.py https://www.yourdomain.com
Run it once, from this folder, after you know your real web address."""
import sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit("Usage: python3 set-domain.py https://www.yourdomain.com")
new = sys.argv[1].rstrip("/")
old = "https://YOUR-DOMAIN.example"
n = 0
for p in pathlib.Path(__file__).resolve().parent.rglob("*"):
    if p.suffix in (".html", ".xml", ".txt") and p.is_file():
        t = p.read_text(encoding="utf-8")
        if old in t:
            p.write_text(t.replace(old, new), encoding="utf-8"); n += 1
print("Updated", n, "files to use", new)
