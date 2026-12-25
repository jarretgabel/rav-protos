#!/usr/bin/env python3
"""Builds each theme's template.html (paste into eBay) and index.html (preview with sample photos)
from skeleton.html + base.css + themes/<slug>.css. Run: python3 build.py
This always builds the latest round. Before starting a new round, copy the built theme folders into
round-<n>/ (change ../img/ to ../../img/ in each index.html) and move their cards in index.html to
a section for that round, so every round stays viewable as it was sent."""
import re, pathlib

ROOT = pathlib.Path(__file__).parent
THEMES = {
    "walnut-and-glass": "Walnut & Glass",
    "gallery-white": "Gallery White",
    "logo-box": "Logo Box",
    "edge-to-edge": "Edge to Edge",
}
# Preview-only photos. The real template keeps the *-LINK placeholders.
SAMPLES = {
    "MAIN-PHOTO-LINK": "records-tubes", "PHOTO-1-LINK": "seat", "PHOTO-2-LINK": "nagra-wall",
    "PHOTO-3-LINK": "res-laight", "PHOTO-4-LINK": "archive",
    "OWNER-PHOTO-LINK": "adam", "GEAR-PHOTO-LINK": "detail-amps",
    "LOGO-LINK": "logo.png",
}

def minify(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s*([{};,>])\s*", r"\1", css)
    return re.sub(r"\n+", "", css).replace(";}", "}").strip()

skeleton = (ROOT / "skeleton.html").read_text()
base = (ROOT / "base.css").read_text()
for slug, name in THEMES.items():
    css = minify(base + (ROOT / "themes" / f"{slug}.css").read_text())
    template = skeleton.replace("{{THEME}}", name).replace("{{CSS}}", css)
    preview = template
    for key, photo in SAMPLES.items():
        preview = preview.replace(f'src="{key}"', f'src="../img/{photo if "." in photo else photo + ".jpg"}"')
    preview = (
        '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{name}: eBay template concept</title>\n'
        '</head>\n<body style="margin:0">\n' + preview + "</body>\n</html>\n"
    )
    out = ROOT / slug
    out.mkdir(exist_ok=True)
    (out / "template.html").write_text(template)
    (out / "index.html").write_text(preview)
    print(f"{slug}: template {len(template):,} chars, css {len(css):,}")
