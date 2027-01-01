# GMVMOT · Pretrained YOLO11m detections

[Test ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-yolo11m-pretrained/GMVMOT_pretrained_YOLO11m_test.zip) · [Validation ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-yolo11m-pretrained/GMVMOT_pretrained_YOLO11m_val.zip) · [Metrics CSV](metrics.csv) · [SHA-256 checksums](SHA256SUMS) · [Release](https://github.com/MinghaoChen-commit/GMVMOT/releases/tag/gmvmot-iv2-yolo11m-pretrained)

These per-frame predictions cover all 448 six-camera sequences across 67 scene categories. YOLO11m uses the original COCO weights without GMVMOT fine-tuning. All 80 classes contribute to one object class. The [fine-tuned YOLO26m release](../gmvmot-yolo26m/) remains the official IV.2 DET1 input.

## Detection performance

The IV.2 validation segment covers 50% to 70% of each sequence. The test segment covers the final 30%. The following scores use the saved boxes before tracking. Rates are percentages.

| Metric | Test | Validation |
| :--- | ---: | ---: |
| Precision ↑ | 80.77 | 80.88 |
| Recall ↑ | 28.34 | 28.22 |
| F1 ↑ | 41.96 | 41.84 |
| AP50 ↑ | 25.76 | 25.78 |
| AP75 ↑ | 20.80 | 20.81 |
| AP50–95 ↑ | 19.42 | 19.32 |
| TP ↑ | 5,422,750 | 3,650,631 |
| FP ↓ | 1,291,412 | 862,828 |
| FN ↓ | 13,709,520 | 9,287,978 |
| GT | 19,132,270 | 12,938,609 |
| DET (scored) | 6,714,162 | 4,513,459 |
| Raw predictions | 6,714,195 | 4,513,536 |
| Ignored predictions | 33 | 77 |
| Camera frames with no predictions | 97,762 | 62,862 |
| Total camera frames | 653,220 | 435,450 |

## Download and verify

Run these commands in a new directory. The [integrity checker](check_bundle.py) uses Python 3 and NumPy. It checks the archive hash, the 2,688 camera arrays, frame counts and box coordinates without loading any annotations.

~~~sh
base=https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-yolo11m-pretrained
curl -fLO "$base/GMVMOT_pretrained_YOLO11m_test.zip"
curl -fLO "$base/GMVMOT_pretrained_YOLO11m_val.zip"
curl -fLO "$base/metrics.csv"
curl -fLO "$base/SHA256SUMS"
sha256sum -c SHA256SUMS
curl -fLO https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/gmvmot-yolo11m/check_bundle.py
python3 check_bundle.py GMVMOT_pretrained_YOLO11m_test.zip GMVMOT_pretrained_YOLO11m_val.zip
~~~

Extract the ZIPs into separate directories to keep both copies of the three metadata files.

~~~sh
unzip GMVMOT_pretrained_YOLO11m_test.zip -d gmvmot-test
unzip GMVMOT_pretrained_YOLO11m_val.zip -d gmvmot-val
~~~

## Data format

Each ZIP includes one NumPy array per sequence and camera at `detections/<split>/<sequence>/<camera>.npy`. For example, the test archive contains `detections/test/S0001/C01.npy`. Each array has shape `(N, 6)` and type `float64`. The six columns are `frame, x, y, width, height, confidence`.

- Frame numbers start at 1 within each split segment. Coordinates use the top-left corner and the original 1920 × 1080 image pixels.
- The files contain detector output only, with no interpolated boxes or tracking IDs. A camera with no detections has an empty `(0, 6)` array.
- `frame_counts.json` records one count for every camera frame, including zeros. `sha256.json` contains the corresponding array hashes. Both use keys such as `S0001/C01.npy`.
- `plan.json` records model and split hashes, class names, inference settings and software versions. Use the raw arrays as tracker input. The ignore filter applies only during scoring.

## Inference and evaluation

The detector ran in FP32 at image size 960 with batch size 16, a 0.25 confidence threshold, class-agnostic NMS at IoU 0.70, a limit of 300 boxes per frame and no test-time augmentation.

The scoring follows the [GMVMOT box evaluation protocol](../gmvmot-yolo26m/#evaluation-protocol). Precision, recall and F1 pool one-to-one matches at IoU ≥ 0.50 across camera frames after the ignore filter. AP ranks the retained detections by confidence and uses 101 recall points. AP50–95 averages ten IoU thresholds from 0.50 to 0.95 in increments of 0.05. The [shared test table](../box-metrics.csv) lists both GMVMOT detectors.

The [reference evaluator](../gmvmot-yolo26m/evaluate.py) contains the matching and AP functions. Its command-line loader expects the original YOLO26m release and checks that archive's hash. Use the checker above to verify these YOLO11m arrays.
