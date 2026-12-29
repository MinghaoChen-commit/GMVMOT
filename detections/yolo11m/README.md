# YOLO11m pedestrian detections

This archive provides the shared DET1 inputs for **WILDTRACK, MultiviewX and MvMHAT-13** in the project's Table II(a) experiment. For the GMVMOT dataset itself, use the [separate YOLO26m detections](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/tree/main/05_detections).

| Dataset | Scene keys | Scored camera frames | Scored detections | Initialization detections |
| --- | --- | ---: | ---: | ---: |
| WILDTRACK | WT | 273 | 6,224 | 155 |
| MultiviewX | MX | 414 | 12,614 | 188 |
| MvMHAT-13 | mh01–mh13 | 30,251 | 195,449 | 0 |
| Total | 15 scenes | 30,938 | 214,287 | 343 |

## Download and verify

From a Linux server with Python 3, run the following commands in an empty directory. The reader and verifier use the Python standard library.

```sh
base=https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/yolo11m
for file in YOLO11m_DET1_test.zip SHA256SUMS; do
  curl -fLsS --retry 3 "$base/$file" -o "$file" || exit 1
done
sha256sum -c SHA256SUMS
python3 -m zipfile -e YOLO11m_DET1_test.zip det1
cd det1
python3 check_bundle.py
python3 export_csv.py --scene WT > wildtrack.csv
```

The expected final line is `PASS 214630 214287`. The first number includes the initialization frames. CSV export includes scored frames by default. Add `--include-init` for tracking and omit `--scene` to export all 15 scenes.

## Frame numbers and coordinates

- Each `inputs/<scene>/boxes.json` stores `frames[t][i]` as `[x, y, width, height, -1, camera]`. Coordinates start at the top left of the original image, in pixels. Cameras start at zero. The value -1 is an anonymous ID placeholder. Pair each row with the same frame and row index in `scores.json` before grouping or sorting.
- Use `protocol.json` for image sizes, detector settings, file hashes, frame ranges and original MvMHAT IDs. The 13 MvMHAT sequences correspond to source IDs 1–10 and 12–14. Reset at each sequence boundary. The JSON frames preserve empty observations.
- For WILDTRACK, initialize at frame 1800 and score frames 1805 through 1995 in steps of five. For MultiviewX, initialize at 330 and score 331 through 399. All included MvMHAT frames are scored.
- The archive contains the exported boxes and their original confidence scores. It excludes images, ground-truth annotations, track identities and model weights.

```python
from check_bundle import observations

for frame, scored, detections in observations("MX"):
    # Each detection is (camera, x, y, width, height, score).
    # Process every frame for tracking and use only scored frames for metrics.
    print(frame, scored, len(detections))
```

## Detection metrics

[metrics.csv](metrics.csv) reports results for the project's scored test windows. YOLO11m used the person class, image size 960, confidence threshold 0.25 and NMS IoU 0.70. TP, FP and FN use per-image one-to-one Hungarian matching at IoU ≥ 0.50. Precision, recall and F1 pool counts across cameras and scenes. AP uses COCO bbox matching and 101 recall points, with the saved scores pooled within each dataset. Predictions below 0.25 were discarded during export, so the AP values describe this frozen detector input. All rates are percentages.

## 中文说明

本包只提供 WILDTRACK、MultiviewX 和 MvMHAT-13 的 YOLO11m 测试检测框与原始置信度。GMVMOT 数据集使用 YOLO26m，请从上方的独立链接获取。下载解压后运行 `python3 check_bundle.py` 校验。直接读取 JSON 时，框和分数须按原帧号、原行号配对。WT 的 1800 帧及 MX 的 330 帧仅用于初始化。需要全部测试计分框时，运行 `python3 export_csv.py > detections.csv`。
