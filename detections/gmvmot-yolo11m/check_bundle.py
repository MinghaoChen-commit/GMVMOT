"""Verify one or more public GMVMOT IV.2 COCO YOLO11m ZIPs using NumPy."""
import argparse
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

import numpy as np


# Archive SHA-256 -> split, camera frames, raw detections, empty camera frames
EXPECTED = {
    "18c84415627ff0f4afef9ce183782caeeb72643cae98fabfd098a3b0e9601a36":
        ("test", 653220, 6714195, 97762),
    "9eecad46ba88101f56beaa15f8084cf75e0f5541748add76dd988327d10298b3":
        ("val", 435450, 4513536, 62862),
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def verify(path):
    sha = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(4 << 20), b""):
            sha.update(chunk)
    require(sha.hexdigest() in EXPECTED, f"Unknown archive SHA-256 for {path}")
    split, frames, boxes, empty = EXPECTED[sha.hexdigest()]
    nf = nb = ne = 0
    with ZipFile(path) as z:
        counts = json.loads(z.read("frame_counts.json"))
        hashes = json.loads(z.read("sha256.json"))
        sequences = {k.split("/")[0] for k in counts}
        keys = {f"{s}/C{i:02d}.npy" for s in sequences for i in range(1, 7)}
        require(len(sequences) == 448 and set(counts) == set(hashes) == keys,
                "Unexpected camera coverage")
        for k in sorted(keys):
            raw = z.read(f"detections/{split}/{k}")
            require(hashlib.sha256(raw).hexdigest() == hashes[k], k)
            a = np.load(io.BytesIO(raw), allow_pickle=False)
            require(a.dtype == np.float64 and a.shape == (sum(counts[k]), 6), k)
            require(np.isfinite(a).all(), k)
            frame, x, y, w, h, score = a.T
            n = len(counts[k])
            require(np.array_equal(frame, np.repeat(np.arange(1, n + 1), counts[k])), k)
            require(((x >= 0) & (y >= 0) & (w > 0) & (h > 0)
                     & (x + w <= 1920.001) & (y + h <= 1080.001)).all(), k)
            require(((score >= 0.25) & (score <= 1)).all(), k)
            nf += n
            nb += len(a)
            ne += counts[k].count(0)
    require((nf, nb, ne) == (frames, boxes, empty), "Unexpected detection totals")
    print(f"OK {split} | 448 sequences | {nf:,} camera frames | "
          f"{nb:,} raw boxes | {ne:,} empty frames")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archives", nargs="+", type=Path)
    for archive in parser.parse_args().archives:
        verify(archive)
