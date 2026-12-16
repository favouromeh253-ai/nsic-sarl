import sys

path = "docs/brand/README.md"
src = open(path, encoding="utf-8").read()

old = """The emblem also carries the French motto _Qualité et Persévérance impliquent
Satisfaction._ (kept as `site.motto`).
"""

new = """**Note on the motto.** The client brief states that the French motto
_Qualité et Persévérance impliquent Satisfaction._ appears in the official logo.
In the supplied `NSIR` file the visible text is the **English slogan** only; the
motto does not appear in this particular artwork. The motto is still treated as
approved company wording (it is printed in the client's catalogue) and is stored
as `site.motto`, but the site never claims it is printed in the logo image. Worth
confirming with the client whether a second lockup carries it.
"""

if old not in src:
    print("ANCHOR NOT FOUND")
    sys.exit(1)

open(path, "w", encoding="utf-8", newline="\n").write(src.replace(old, new, 1))
print("patched", path)
