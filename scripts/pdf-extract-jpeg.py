"""
Extract embedded JPEG (DCTDecode) images from a PDF.

Each DCTDecode stream is a complete JPEG file, so it can be written straight
out. Used to recover the client's logo artwork from a supplied PDF without
installing a PDF library.

Usage: python scripts/pdf-extract-jpeg.py <file.pdf> <out_dir>
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

# A JPEG starts with FFD8 and ends with FFD9; PDF stores it verbatim.
SOI = b"\xff\xd8\xff"
EOI = b"\xff\xd9"
STREAM_RE = re.compile(rb"stream\r?\n", re.DOTALL)


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: python scripts/pdf-extract-jpeg.py <file.pdf> <out_dir>", file=sys.stderr)
        return 2

    raw = Path(sys.argv[1]).read_bytes()
    out_dir = Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)

    count = 0
    for match in STREAM_RE.finditer(raw):
        start = match.end()
        if raw[start : start + 3] != SOI:
            continue
        end = raw.find(EOI, start)
        if end == -1:
            continue
        count += 1
        path = out_dir / f"image-{count:02d}.jpg"
        path.write_bytes(raw[start : end + 2])
        print(f"{path}  {end + 2 - start} bytes")

    print(f"extracted {count} JPEG image(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
