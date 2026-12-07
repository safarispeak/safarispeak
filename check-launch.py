#!/usr/bin/env python3
"""Launch check: shows what is still a placeholder. Run from this folder:  python3 check-launch.py
Nothing here changes any file."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent
idx = (root / "index.html").read_text(encoding="utf-8")
def cfg(name):
    m = re.search(r'var %s\s*=\s*"([^"]*)"' % name, idx); return m.group(1) if m else ""
def exists(pattern): return any(root.glob(pattern))
checks = []
def add(ok, label, fix, required=True): checks.append((ok, label, fix, required))
add("YOUR-DOMAIN.example" not in idx, "Web address set", "python3 set-domain.py https://www.yourdomain.com")
m = re.search(r'var WHATSAPP_NUMBER = \[([^\]]*)\]', idx)
num = "".join(re.findall(r'"([^"]*)"', m.group(1))) if m else ""
add(bool(re.fullmatch(r"\d{11,15}", num)) and num != "254700000000", "WhatsApp number is real", "Edit WHATSAPP_NUMBER in index.html")
add(bool(re.search(r'var MPESA = \{type: "(till|paybill|send)"', idx)), "M-Pesa details filled in", "Edit the MPESA line in index.html (see SETUP.md)", False)
add(bool(re.search(r'https://(www\.)?paypal\.com/', idx)), "PayPal link added", "Edit PAY_ITEM_LINKS in index.html (see SETUP.md)", False)
add(bool(re.search(r'https://(www\.)?wise\.com/', idx)), "Wise link added", "Optional. Edit PAY_ITEM_LINKS in index.html", False)
add(bool(cfg("BOOKING_URL")), "Booking link (Calendly, Cal.com)", "Set BOOKING_URL, or leave empty to use WhatsApp", False)
add(bool(cfg("FREE_LESSON_URL")), "Free lesson PDF link", "Set FREE_LESSON_URL (the page still works by WhatsApp without it)", False)
add(exists("audio/*.mp3"), "Pronunciation audio recorded", "See audio/README.txt", False)
add(exists("video/hello.*"), "Hello video added", "See video/README.txt", False)
add(exists("images/gallery/1.*") and not (root/"images/gallery/1.README").exists(), "Gallery photos added", "See images/gallery/README.txt", False)
add(bool(cfg("ANALYTICS_DOMAIN")), "Analytics switched on", "Optional. Set ANALYTICS_DOMAIN (see SETUP.md)", False)
add("testimonials: []" not in idx, "Real testimonials added", "Optional. Only add words real students gave you permission to share", False)
bad = 0
print("Safari Speak launch check\n")
for ok, label, fix, req in checks:
    mark = "OK   " if ok else ("TODO " if req else "later")
    print("[%s] %s" % (mark, label) + ("" if ok else "\n        -> " + fix))
    bad += (not ok and req)
print("\n%d required item(s) left." % bad if bad else "\nAll required items are done. Test on a real phone, then publish.")
