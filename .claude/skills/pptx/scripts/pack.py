"""[local addition] Re-zip an unpacked .pptx/.potx folder without the `zip` CLI.

Git Bash on Windows ships `unzip` but not `zip`, so the upstream
`(cd unpacked && zip -XrDy ../out.pptx .)` step cannot run here.

Usage:
    python scripts/pack.py unpacked/ out.pptx

Writes [Content_Types].xml first (as Office does), stores every other file
with forward-slash names, skips directory entries, and overwrites `out`
so parts you deleted from the folder do not survive.
"""

from __future__ import annotations

import sys
import zipfile
from pathlib import Path

CONTENT_TYPES = "[Content_Types].xml"


def pack(src: Path, out: Path) -> int:
    if not (src / CONTENT_TYPES).is_file():
        raise SystemExit(f"{src} has no {CONTENT_TYPES}: not an unpacked Office package")
    files = sorted(p for p in src.rglob("*") if p.is_file())
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists():
        out.unlink()
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(src / CONTENT_TYPES, CONTENT_TYPES)
        for p in files:
            name = p.relative_to(src).as_posix()
            if name != CONTENT_TYPES:
                z.write(p, name)
    return len(files)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    n = pack(Path(sys.argv[1]), Path(sys.argv[2]))
    print(f"Packed {n} files into {sys.argv[2]}")
