"""
Minimal stdlib-only PDF text extractor (no third-party dependencies).

Decompresses FlateDecode content streams and pulls the strings out of the
text-showing operators (Tj, TJ, ', "). Good enough to read a business
document; not a full PDF parser. Used to read client-supplied PDFs without
installing a PDF library.

Usage: python scripts/pdf-text.py <file.pdf>
"""

from __future__ import annotations

import re
import sys
import zlib

STREAM_RE = re.compile(rb"stream\r?\n(.*?)endstream", re.DOTALL)


def decompress_streams(raw: bytes) -> list[str]:
    """Return every FlateDecode stream in the file as decoded text."""
    out: list[str] = []
    for match in STREAM_RE.finditer(raw):
        blob = match.group(1)
        try:
            data = zlib.decompress(blob)
        except zlib.error:
            continue
        out.append(data.decode("latin-1", errors="replace"))
    return out


def unescape_pdf_string(s: str) -> str:
    """Resolve PDF string escapes such as \\( \\) \\\\ and octal codes."""
    s = s.replace("\\(", "(").replace("\\)", ")").replace("\\\\", "\\")
    s = re.sub(r"\\([0-7]{1,3})", lambda m: chr(int(m.group(1), 8)), s)
    s = s.replace("\\n", "\n").replace("\\r", "").replace("\\t", "\t")
    return s


def extract_text(content: str) -> list[str]:
    """Collect text from Tj / TJ operators, one line per text block."""
    lines: list[str] = []

    # TJ arrays: [ (a) -12 (b) ] TJ  -> concatenate the string parts.
    for arr in re.finditer(r"\[(.*?)\]\s*TJ", content, re.DOTALL):
        parts = re.findall(r"\((.*?)(?<!\\)\)", arr.group(1), re.DOTALL)
        text = "".join(unescape_pdf_string(p) for p in parts)
        if text.strip():
            lines.append(text)

    # Simple Tj strings.
    for single in re.finditer(r"\((.*?)(?<!\\)\)\s*Tj", content, re.DOTALL):
        text = unescape_pdf_string(single.group(1))
        if text.strip():
            lines.append(text)

    return lines


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python scripts/pdf-text.py <file.pdf>", file=sys.stderr)
        return 2

    with open(sys.argv[1], "rb") as fh:
        raw = fh.read()

    seen: set[str] = set()
    for index, stream in enumerate(decompress_streams(raw), start=1):
        lines = extract_text(stream)
        if not lines:
            continue
        print(f"--- stream {index} ---")
        for line in lines:
            cleaned = " ".join(line.split())
            # Content streams are shared between pages; skip repeats.
            if cleaned and cleaned not in seen:
                seen.add(cleaned)
                print(cleaned)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
